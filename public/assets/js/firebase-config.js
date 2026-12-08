/* ==========================================================================
   Firebase web config
   --------------------------------------------------------------------------
   Fill in `apiKey` and `appId` from:
   Firebase Console -> Project settings -> General -> Your apps -> SDK setup.

   These values are PUBLIC by design (they identify the project, not authorize
   admin access). Real protection comes from the Firestore security rules in
   `firestore.rules`, which only allow validated anonymous creates on the
   `contactMessages` collection and block all reads.
   ========================================================================== */

export const firebaseConfig = {
    apiKey: "",
    authDomain: "shriharish-portfolio-24c43.firebaseapp.com",
    projectId: "shriharish-portfolio-24c43",
    storageBucket: "shriharish-portfolio-24c43.appspot.com",
    messagingSenderId: "",
    appId: ""
};

export const CONTACT_COLLECTION = "contactMessages";

export function isConfigured() {
    return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);
}
