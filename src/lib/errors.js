// Firestore error → a message the admin (or customer) can act on
export function firestoreMessage(err, action = 'That') {
  switch (err?.code) {
    case 'permission-denied':
      return 'Permission denied: you are not an admin, or the latest firestore.rules are not published in the Firebase console.';
    case 'unavailable':
    case 'deadline-exceeded':
      return 'Could not reach the database. Check your internet connection and try again.';
    case 'invalid-argument':
      return `${action} failed: some of the data is not valid (a product must stay under 1 MB).`;
    case 'not-found':
      return `${action} failed: it no longer exists in the database.`;
    default:
      return `${action} failed. Please try again.`;
  }
}
