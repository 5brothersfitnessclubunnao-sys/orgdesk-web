UPLOAD KAISE KAREIN
===================

1-website-OM  ->  OM Software wali website (GitHub) me, purani files ki jagah.
   Saari 7 files ek hi folder me rakho. Baaki purani files (index, plans, staff-portal...) waise hi rehne do.

2-website-gym-attendance  ->  5 Brother's Fitness Club wali alag website me.
   Sirf attendance-fixed-v2.html badlo. (Yeh OM wali auth-gate.js se alag hai, dono ko mix mat karna.)

3-firebase-aur-scripts-WEBSITE-PAR-NAHI  ->  website par NAHI daalna.
   firestore_rules.txt : Firebase Console -> Firestore -> Rules me paste karo. PEHLE Rules Playground me test karo, phir Publish.
   set-subscription.js : Cloud Shell me chalane ki script (node set-subscription.js GYM_ID 99|199|399|499|999).

LAUNCH SE PEHLE (order me)
1. Rules publish (test ke baad).
2. set-master-admin.js (aapke paas pehle se hai) Cloud Shell me apni UID se chalao.
3. prime-master-login.html par login karke check karo: "Master Admin verified" aata hai.
4. Ek TEST gym par poora flow chalao: signup, member, attendance, plan request, approval.
5. Asli grahak tab lao jab Licence key wala server hissa bhi ban jaye.

ABHI KHULA HAI
- License keys (OM-BFC-2026-...) code me likhi hain.
- 7 din ka Trial phone me rakha hai.
- Bina login wala "local owner" raasta (tenant-access.js).
- realtime-sync.js: default_workspace + purana project bfc-gym-215ae.
- Developer page me customer ka password saada text me save hota hai.
- readSaas/writeSaas abhi sirf usi phone me data rakhte hain.
