import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { after, before, beforeEach, describe, it } from 'node:test';
import {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds
} from '@firebase/rules-unit-testing';
import type { RulesTestContext, RulesTestEnvironment } from '@firebase/rules-unit-testing';
import { fileURLToPath } from 'node:url';

const projectId = 'demo-nasmat-security';
const roles = ['coordinator', 'team_leader', 'volunteer', 'specialist', 'support_staff'] as const;
type TestRole = typeof roles[number];
const uidFor = (role: TestRole) => `${role}-uid`;

let testEnv: RulesTestEnvironment;
type TestFirestore = ReturnType<RulesTestContext['firestore']>;
type TestDocumentReference = ReturnType<TestFirestore['doc']>;
type TestCollectionReference = ReturnType<TestFirestore['collection']>;
type TestSetData = Parameters<TestDocumentReference['set']>[0];

function doc(db: TestFirestore, ...segments: string[]) {
  return db.doc(segments.join('/'));
}

function collection(db: TestFirestore, path: string) {
  return db.collection(path);
}

function getDoc(reference: TestDocumentReference) {
  return reference.get();
}

function getDocs(reference: TestCollectionReference) {
  return reference.get();
}

function setDoc(reference: TestDocumentReference, data: TestSetData) {
  return reference.set(data);
}

function contextFor(role: TestRole, uid = uidFor(role)) {
  return testEnv.authenticatedContext(uid, { role });
}

async function seedData() {
  await testEnv.withSecurityRulesDisabled(async (context) => {
    const db = context.firestore();
    const writes = [
      ...roles.map((role) => setDoc(doc(db, 'users', uidFor(role)), {
        uid: uidFor(role),
        displayName: role,
        createdAt: 'test'
      })),
      ...roles.map((role) => setDoc(doc(db, 'users', uidFor(role), 'notes', 'private'), {
        userId: uidFor(role),
        text: 'synthetic private note'
      })),
      ...roles.map((role) => setDoc(doc(db, 'users', uidFor(role), 'assessments', 'evaluation'), {
        userId: uidFor(role),
        score: 1
      })),
      setDoc(doc(db, 'content', 'draft'), { title: 'Synthetic draft', isPublished: false }),
      setDoc(doc(db, 'content', 'published'), { title: 'Synthetic published item', isPublished: true }),
      setDoc(doc(db, 'support_requests', 'assigned-to-staff'), {
        userId: 'volunteer-uid',
        assignedTo: 'support_staff-uid',
        status: 'pending'
      }),
      setDoc(doc(db, 'support_requests', 'assigned-to-other'), {
        userId: 'volunteer-uid',
        assignedTo: 'another-staff-uid',
        status: 'pending'
      }),
      setDoc(doc(db, 'support_requests', 'unassigned'), {
        userId: 'volunteer-uid',
        status: 'pending'
      })
    ];
    await Promise.all(writes);
  });
}

before(async () => {
  const rules = readFileSync(fileURLToPath(new URL('../firestore.rules', import.meta.url)), 'utf8');
  testEnv = await initializeTestEnvironment({
    projectId,
    firestore: { rules }
  });
});

beforeEach(async () => {
  await testEnv.clearFirestore();
  await seedData();
});

after(async () => {
  await testEnv.cleanup();
});

describe('role-scoped access to existing user data', () => {
  for (const role of roles) {
    it(`${role} can access their own profile and notes, but not another user's`, async () => {
      const db = contextFor(role).firestore();
      const otherUid = role === 'coordinator' ? 'team_leader-uid' : 'coordinator-uid';
      await assertSucceeds(getDoc(doc(db, 'users', uidFor(role))));
      await assertSucceeds(getDoc(doc(db, 'users', uidFor(role), 'notes', 'private')));
      await assertFails(getDoc(doc(db, 'users', otherUid)));
      await assertFails(getDoc(doc(db, 'users', otherUid, 'notes', 'private')));
    });

    it(`${role} cannot assign privileged claims through a user profile`, async () => {
      const db = contextFor(role).firestore();
      const profile = doc(db, 'users', uidFor(role));
      await assertFails(profile.update({ role: 'coordinator' }));
      await assertFails(profile.update({ claims: { role: 'coordinator' } }));
      await assertFails(setDoc(doc(db, 'users', `new-${role}`), {
        uid: `new-${role}`,
        role: 'coordinator',
        createdAt: 'test'
      }));
    });
  }

  it('lets non-specialists access their own private evaluations only', async () => {
    for (const role of roles.filter((candidate) => candidate !== 'specialist')) {
      const db = contextFor(role).firestore();
      const otherUid = role === 'coordinator' ? 'team_leader-uid' : 'coordinator-uid';
      await assertSucceeds(getDoc(doc(db, 'users', uidFor(role), 'assessments', 'evaluation')));
      await assertFails(getDoc(doc(db, 'users', otherUid, 'assessments', 'evaluation')));
    }
  });

  it('denies specialists every private evaluation, including their own', async () => {
    const db = contextFor('specialist').firestore();
    await assertFails(getDoc(doc(db, 'users', uidFor('specialist'), 'assessments', 'evaluation')));
    await assertFails(getDoc(doc(db, 'users', 'volunteer-uid', 'assessments', 'evaluation')));
  });
});

describe('role-scoped content and support requests', () => {
  it('allows coordinators to manage content but not other users’ private data', async () => {
    const db = contextFor('coordinator').firestore();
    await assertSucceeds(getDoc(doc(db, 'content', 'draft')));
    await assertSucceeds(setDoc(doc(db, 'content', 'new-draft'), {
      title: 'Coordinator-created draft',
      isPublished: false
    }));
    await assertFails(getDoc(doc(db, 'users', 'volunteer-uid', 'notes', 'private')));
  });

  it('allows specialists to read drafts without granting private-data or write access', async () => {
    const db = contextFor('specialist').firestore();
    await assertSucceeds(getDoc(doc(db, 'content', 'draft')));
    await assertFails(setDoc(doc(db, 'content', 'specialist-draft'), {
      title: 'Not allowed',
      isPublished: false
    }));
  });

  for (const role of ['team_leader', 'volunteer', 'support_staff'] as const) {
    it(`does not grant ${role} access to unpublished content`, async () => {
      const db = contextFor(role).firestore();
      await assertSucceeds(getDoc(doc(db, 'content', 'published')));
      await assertFails(getDoc(doc(db, 'content', 'draft')));
    });
  }

  it('limits support staff to cases assigned to their UID', async () => {
    const db = contextFor('support_staff').firestore();
    await assertSucceeds(getDoc(doc(db, 'support_requests', 'assigned-to-staff')));
    await assertSucceeds(doc(db, 'support_requests', 'assigned-to-staff').update({
      status: 'in_review'
    }));
    await assertFails(getDoc(doc(db, 'support_requests', 'assigned-to-other')));
    await assertFails(getDoc(doc(db, 'support_requests', 'unassigned')));
    await assertFails(doc(db, 'support_requests', 'assigned-to-staff').update({
      assignedTo: 'another-staff-uid'
    }));
  });

  it('does not grant unassigned support access to coordinators or specialists', async () => {
    for (const role of ['coordinator', 'team_leader', 'specialist'] as const) {
      const db = contextFor(role).firestore();
      await assertFails(getDoc(doc(db, 'support_requests', 'assigned-to-staff')));
    }
  });

  it('allows users to create only their own unassigned support request', async () => {
    const db = contextFor('volunteer').firestore();
    await assertSucceeds(setDoc(doc(db, 'support_requests', 'my-request'), {
      userId: uidFor('volunteer'),
      status: 'pending',
      message: 'synthetic request'
    }));
    await assertFails(setDoc(doc(db, 'support_requests', 'claimed-request'), {
      userId: uidFor('volunteer'),
      assignedTo: uidFor('support_staff'),
      status: 'pending'
    }));
  });
});

describe('unauthenticated and undeployed initiative data', () => {
  it('denies unauthenticated profile and support-request access', async () => {
    const db = testEnv.unauthenticatedContext().firestore();
    await assertFails(getDoc(doc(db, 'users', 'volunteer-uid')));
    await assertFails(setDoc(doc(db, 'users', 'guest'), { uid: 'guest' }));
    await assertFails(setDoc(doc(db, 'support_requests', 'guest-request'), {
      userId: 'guest',
      status: 'pending'
    }));
  });

  it('denies volunteer and contact record access until those collections are designed', async () => {
    const guestDb = testEnv.unauthenticatedContext().firestore();
    await assertFails(getDoc(doc(guestDb, 'volunteers', 'volunteer-uid')));
    await assertFails(setDoc(doc(guestDb, 'volunteers', 'volunteer-uid'), { uid: 'volunteer-uid' }));
    await assertFails(getDocs(collection(guestDb, 'contacts')));
    await assertFails(setDoc(doc(guestDb, 'contacts', 'contact'), { value: 'synthetic' }));
  });
});
