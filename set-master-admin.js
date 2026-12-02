/**
 * OM Software — Master Admin Claim Setter
 * Cloud Shell me chalao:
 *   node set-master-admin.js saurabhsingh007604@gmail.com
 *
 * Ya UID se:
 *   node set-master-admin.js UID_HERE
 */
const admin = require('firebase-admin');

const arg = (process.argv[2] || '').trim();
if (!arg) {
  console.error('Usage: node set-master-admin.js EMAIL_OR_UID');
  process.exit(1);
}

admin.initializeApp({
  credential: admin.credential.applicationDefault(),
  projectId: 'orgdesk-fc207'
});

async function run() {
  let user;
  try {
    if (arg.includes('@')) {
      user = await admin.auth().getUserByEmail(arg);
    } else {
      user = await admin.auth().getUser(arg);
    }
  } catch (e) {
    console.error('User nahi mila:', e.message);
    process.exit(1);
  }

  console.log('User found:');
  console.log('  UID  :', user.uid);
  console.log('  Email:', user.email || '(none)');
  console.log('  Current claims:', JSON.stringify(user.customClaims || {}));

  // Merge existing claims + masterAdmin
  const newClaims = Object.assign({}, user.customClaims || {}, {
    masterAdmin: true
  });

  await admin.auth().setCustomUserClaims(user.uid, newClaims);
  console.log('✅ masterAdmin claim set ho gaya.');

  // Double-check
  const updated = await admin.auth().getUser(user.uid);
  console.log('  New claims:', JSON.stringify(updated.customClaims || {}));

  // Optional: also write a marker doc (master-admin.html is fallback check karta hai)
  try {
    await admin.firestore().collection('masters').doc(user.uid).set({
      email: user.email || null,
      setAt: admin.firestore.FieldValue.serverTimestamp(),
      setBy: 'set-master-admin.js'
    }, { merge: true });
    console.log('✅ masters/' + user.uid + ' document bhi ban gaya (fallback).');
  } catch (e) {
    console.warn('masters doc nahi bana (rules?):', e.message);
  }

  console.log('\nAb phone par:');
  console.log('1. App se Logout karo');
  console.log('2. Browser cache clear / force refresh');
  console.log('3. prime-master-login.html par dubara login karo');
  console.log('4. "Master Admin verified" dikhna chahiye');
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
