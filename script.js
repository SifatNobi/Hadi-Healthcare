/**
 * ============================================
 * HADI HEALTHCARE - SCRIPT.JS WITH FIREBASE
 * Patient-Helper Connection Platform
 * ============================================
 */

// ==================== FIREBASE CONFIGURATION ====================
// IMPORTANT: Replace these values with YOUR Firebase config from Step 3!
const firebaseConfig = {
    apiKey: "YOUR_API_KEY_HERE",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
   // Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCFQZy-rmILQy4toGFFSxouOVA3QjiG_iU",
  authDomain: "hadi-healthcare-14b2f.firebaseapp.com",
  projectId: "hadi-healthcare-14b2f",
  storageBucket: "hadi-healthcare-14b2f.firebasestorage.app",
  messagingSenderId: "762479634885",
  appId: "1:762479634885:web:11f61abf869aa1ebc883ac",
  measurementId: "G-MGSJ83ET14"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase services
const auth = firebase.auth();
const db = firebase.firestore();

// ==================== LANGUAGE TRANSLATIONS ====================
const translations = {
    en: {
        // Header
        logout: "Logout",
        
        // Home Section
        heroTitle: "Connecting Patients with Local Helpers",
        heroSubtitle: "A community-based platform helping patients traveling for treatment connect with trusted local helpers in their destination city.",
        howItWorks: "How It Works",
        step1Title: "Select Treatment City",
        step1Desc: "Patient selects the city where they will receive treatment",
        step2Title: "Helper Searches City",
        step2Desc: "Helpers search for patient requests in cities they can assist",
        step3Title: "Phone Connection",
        step3Desc: "Helper calls the patient directly via phone",
        step4Title: "Offline Assistance",
        step4Desc: "Help happens in person, outside the platform",
        getStarted: "Get Started",
        needHelp: "I Need Help",
        wantHelp: "I Want to Help",
        noPayments: "No Platform Payments",
        noPaymentsDesc: "We don't handle any payments. All arrangements are made directly between patients and helpers.",
        noMedical: "No Medical Advice",
        noMedicalDesc: "We connect you with helpers, not medical professionals. We don't provide any medical guidance.",
        phoneOnly: "Phone Contact Only",
        phoneOnlyDesc: "All communication happens via phone calls. There's no in-app chat feature.",
        
        // Auth Section
        login: "Login",
        signUp: "Sign Up",
        welcomeBack: "Welcome Back",
        createAccount: "Create Account",
        email: "Email Address",
        password: "Password",
        confirmPassword: "Confirm Password",
        fullName: "Full Name",
        selectRole: "I am a...",
        patient: "Patient",
        helper: "Helper",
        patientDesc: "Seeking assistance during treatment",
        helperDesc: "Ready to help patients in my city",
        loginBtn: "Login",
        signUpBtn: "Create Account",
        noAccount: "Don't have an account? Sign up above",
        hasAccount: "Already have an account? Login above",
        backHome: "← Back to Home",
        
        // Validation Messages
        emailRequired: "Email is required",
        emailInvalid: "Please enter a valid email",
        passwordRequired: "Password is required",
        passwordMin: "Password must be at least 6 characters",
        passwordMatch: "Passwords do not match",
        nameRequired: "Name is required",
        roleRequired: "Please select a role",
        cityRequired: "Please select a city",
        descriptionRequired: "Please describe the help you need",
        phoneRequired: "Phone number is required",
        phoneInvalid: "Please enter a valid phone number",
        loginError: "Invalid email or password",
        signupError: "Could not create account. Try again.",
        emailExists: "An account with this email already exists",
        
        // Patient Dashboard
        patientDashboard: "Patient Dashboard",
        patientDashboardDesc: "Post your help request and connect with local helpers",
        safetyWarning: "Safety Warning",
        patientWarning: "Do not pay the helper upfront and get scammed. Only pay once treatment is done.",
        postRequest: "Post Help Request",
        nameNickname: "Name or Nickname",
        treatmentCity: "City Where Treatment Will Occur",
        helpDescription: "Help Request Description",
        phoneNumber: "Phone Number",
        cityHelperText: "Search and select the city where you'll receive treatment",
        descriptionHelperText: "Describe the general assistance you need (not medical advice)",
        phoneHelperText: "Helpers will contact you on this number",
        submitRequest: "Submit Request",
        updateRequest: "Update Request",
        cancelEdit: "Cancel",
        myRequest: "My Active Request",
        noRequestYet: "You haven't posted a request yet",
        activeStatus: "Active",
        editRequest: "Edit",
        deleteRequest: "Delete",
        viewDisclaimer: "View Disclaimer",
        requestPosted: "Your request has been posted successfully!",
        requestUpdated: "Your request has been updated!",
        requestDeleted: "Your request has been deleted",
        
        // Helper Dashboard
        helperDashboard: "Helper Dashboard",
        helperDashboardDesc: "Search for patient requests in your city and offer assistance",
        ethicsWarning: "Ethics Reminder",
        helperWarning: "Do not let greed take over and scam patients.",
        searchCity: "Search City",
        searchCityHelper: "Enter a city name to find patients needing help",
        showingRequestsFor: "Showing requests for:",
        clearSearch: "Clear Search",
        patientRequests: "Patient Requests",
        searchToViewRequests: "Search a city to view patient requests",
        noRequestsInCity: "No patient requests found in this city",
        callPatient: "📞 Call Patient",
        requestsFound: "requests found",
        
        // Disclaimer
        disclaimerTitle: "Disclaimer & Terms",
        disclaimer1: "Hadi Healthcare only connects patients with independent helpers. We do not employ or endorse any helper.",
        disclaimer2: "No medical advice or treatment is provided through this platform. We are not a healthcare provider.",
        disclaimer3: "All interactions after initial contact are the sole responsibility of the users involved.",
        useAtOwnRisk: "Use this platform at your own risk and discretion.",
        goBack: "Go Back",
        
        // Footer
        footerTagline: "Community-based patient assistance platform",
        allRights: "All rights reserved.",
        
        // Loading states
        loading: "Loading...",
        saving: "Saving...",
        deleting: "Deleting..."
    },
    
    bn: {
        // Header
        logout: "লগআউট",
        
        // Home Section
        heroTitle: "রোগীদের স্থানীয় সহায়কদের সাথে সংযুক্ত করা",
        heroSubtitle: "চিকিৎসার জন্য ভ্রমণরত রোগীদের গন্তব্য শহরে বিশ্বস্ত স্থানীয় সহায়কদের সাথে সংযুক্ত করতে সাহায্যকারী একটি সম্প্রদায়-ভিত্তিক প্ল্যাটফর্ম।",
        howItWorks: "এটি কীভাবে কাজ করে",
        step1Title: "চিকিৎসার শহর নির্বাচন",
        step1Desc: "রোগী যে শহরে চিকিৎসা নেবেন সেই শহর নির্বাচন করেন",
        step2Title: "সহায়ক শহর অনুসন্ধান করেন",
        step2Desc: "সহায়করা যে শহরে সাহায্য করতে পারেন সেখানে রোগীর অনুরোধ খোঁজেন",
        step3Title: "ফোনে যোগাযোগ",
        step3Desc: "সহায়ক সরাসরি ফোনে রোগীকে কল করেন",
        step4Title: "অফলাইনে সহায়তা",
        step4Desc: "সাহায্য প্ল্যাটফর্মের বাইরে সশরীরে হয়",
        getStarted: "শুরু করুন",
        needHelp: "আমার সাহায্য দরকার",
        wantHelp: "আমি সাহায্য করতে চাই",
        noPayments: "প্ল্যাটফর্মে কোনো পেমেন্ট নেই",
        noPaymentsDesc: "আমরা কোনো পেমেন্ট পরিচালনা করি না। সমস্ত ব্যবস্থা সরাসরি রোগী এবং সহায়কদের মধ্যে হয়।",
        noMedical: "কোনো চিকিৎসা পরামর্শ নেই",
        noMedicalDesc: "আমরা আপনাকে সহায়কদের সাথে সংযুক্ত করি, চিকিৎসা পেশাদারদের সাথে নয়। আমরা কোনো চিকিৎসা নির্দেশনা প্রদান করি না।",
        phoneOnly: "শুধুমাত্র ফোনে যোগাযোগ",
        phoneOnlyDesc: "সমস্ত যোগাযোগ ফোন কলের মাধ্যমে হয়। কোনো ইন-অ্যাপ চ্যাট বৈশিষ্ট্য নেই।",
        
        // Auth Section
        login: "লগইন",
        signUp: "সাইন আপ",
        welcomeBack: "স্বাগতম",
        createAccount: "অ্যাকাউন্ট তৈরি করুন",
        email: "ইমেইল ঠিকানা",
        password: "পাসওয়ার্ড",
        confirmPassword: "পাসওয়ার্ড নিশ্চিত করুন",
        fullName: "পুরো নাম",
        selectRole: "আমি একজন...",
        patient: "রোগী",
        helper: "সহায়ক",
        patientDesc: "চিকিৎসার সময় সহায়তা খুঁজছি",
        helperDesc: "আমার শহরে রোগীদের সাহায্য করতে প্রস্তুত",
        loginBtn: "লগইন",
        signUpBtn: "অ্যাকাউন্ট তৈরি করুন",
        noAccount: "অ্যাকাউন্ট নেই? উপরে সাইন আপ করুন",
        hasAccount: "ইতিমধ্যে অ্যাকাউন্ট আছে? উপরে লগইন করুন",
        backHome: "← হোমে ফিরুন",
        
        // Validation Messages
        emailRequired: "ইমেইল প্রয়োজন",
        emailInvalid: "একটি বৈধ ইমেইল লিখুন",
        passwordRequired: "পাসওয়ার্ড প্রয়োজন",
        passwordMin: "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে",
        passwordMatch: "পাসওয়ার্ড মিলছে না",
        nameRequired: "নাম প্রয়োজন",
        roleRequired: "অনুগ্রহ করে একটি ভূমিকা নির্বাচন করুন",
        cityRequired: "অনুগ্রহ করে একটি শহর নির্বাচন করুন",
        descriptionRequired: "আপনার কী সাহায্য দরকার তা বর্ণনা করুন",
        phoneRequired: "ফোন নম্বর প্রয়োজন",
        phoneInvalid: "একটি বৈধ ফোন নম্বর লিখুন",
        loginError: "ভুল ইমেইল বা পাসওয়ার্ড",
        signupError: "অ্যাকাউন্ট তৈরি করা যায়নি। আবার চেষ্টা করুন।",
        emailExists: "এই ইমেইলে একটি অ্যাকাউন্ট আছে",
        
        // Patient Dashboard
        patientDashboard: "রোগীর ড্যাশবোর্ড",
        patientDashboardDesc: "আপনার সাহায্যের অনুরোধ পোস্ট করুন এবং স্থানীয় সহায়কদের সাথে সংযুক্ত হন",
        safetyWarning: "নিরাপত্তা সতর্কতা",
        patientWarning: "আগে থেকে সহায়ককে টাকা দেবেন না এবং প্রতারিত হবেন না। চিকিৎসা শেষ হওয়ার পরেই টাকা প্রদান করুন।",
        postRequest: "সাহায্যের অনুরোধ পোস্ট করুন",
        nameNickname: "নাম বা ডাকনাম",
        treatmentCity: "যে শহরে চিকিৎসা হবে",
        helpDescription: "সাহায্যের অনুরোধের বিবরণ",
        phoneNumber: "ফোন নম্বর",
        cityHelperText: "আপনি যে শহরে চিকিৎসা নেবেন সেটি অনুসন্ধান করুন এবং নির্বাচন করুন",
        descriptionHelperText: "আপনার কী সাধারণ সহায়তা প্রয়োজন তা বর্ণনা করুন (চিকিৎসা পরামর্শ নয়)",
        phoneHelperText: "সহায়করা এই নম্বরে আপনার সাথে যোগাযোগ করবে",
        submitRequest: "অনুরোধ জমা দিন",
        updateRequest: "অনুরোধ আপডেট করুন",
        cancelEdit: "বাতিল",
        myRequest: "আমার সক্রিয় অনুরোধ",
        noRequestYet: "আপনি এখনও কোনো অনুরোধ পোস্ট করেননি",
        activeStatus: "সক্রিয়",
        editRequest: "সম্পাদনা",
        deleteRequest: "মুছুন",
        viewDisclaimer: "দাবিত্যাগ দেখুন",
        requestPosted: "আপনার অনুরোধ সফলভাবে পোস্ট করা হয়েছে!",
        requestUpdated: "আপনার অনুরোধ আপডেট করা হয়েছে!",
        requestDeleted: "আপনার অনুরোধ মুছে ফেলা হয়েছে",
        
        // Helper Dashboard
        helperDashboard: "সহায়কের ড্যাশবোর্ড",
        helperDashboardDesc: "আপনার শহরে রোগীর অনুরোধ খুঁজুন এবং সহায়তা প্রদান করুন",
        ethicsWarning: "নৈতিকতার অনুস্মারক",
        helperWarning: "লোভের বশে পড়ে রোগীদের প্রতারণা করবেন না।",
        searchCity: "শহর অনুসন্ধান",
        searchCityHelper: "সাহায্য প্রয়োজন এমন রোগী খুঁজতে শহরের নাম লিখুন",
        showingRequestsFor: "অনুরোধ দেখানো হচ্ছে:",
        clearSearch: "অনুসন্ধান মুছুন",
        patientRequests: "রোগীর অনুরোধ",
        searchToViewRequests: "রোগীর অনুরোধ দেখতে একটি শহর অনুসন্ধান করুন",
        noRequestsInCity: "এই শহরে কোনো রোগীর অনুরোধ পাওয়া যায়নি",
        callPatient: "📞 রোগীকে কল করুন",
        requestsFound: "টি অনুরোধ পাওয়া গেছে",
        
        // Disclaimer
        disclaimerTitle: "দাবিত্যাগ ও শর্তাবলী",
        disclaimer1: "হাদি হেলথকেয়ার শুধুমাত্র রোগীদের স্বাধীন সহায়কদের সাথে সংযুক্ত করে। আমরা কোনো সহায়ককে নিয়োগ বা অনুমোদন করি না।",
        disclaimer2: "এই প্ল্যাটফর্মের মাধ্যমে কোনো চিকিৎসা পরামর্শ বা চিকিৎসা প্রদান করা হয় না। আমরা কোনো স্বাস্থ্যসেবা প্রদানকারী নই।",
        disclaimer3: "প্রাথমিক যোগাযোগের পরে সমস্ত মিথস্ক্রিয়া সংশ্লিষ্ট ব্যবহারকারীদের একমাত্র দায়িত্ব।",
        useAtOwnRisk: "আপনার নিজের ঝুঁকি এবং বিবেচনায় এই প্ল্যাটফর্ম ব্যবহার করুন।",
        goBack: "ফিরে যান",
        
        // Footer
        footerTagline: "সম্প্রদায়-ভিত্তিক রোগী সহায়তা প্ল্যাটফর্ম",
        allRights: "সর্বস্বত্ব সংরক্ষিত।",
        
        // Loading states
        loading: "লোড হচ্ছে...",
        saving: "সংরক্ষণ করা হচ্ছে...",
        deleting: "মুছে ফেলা হচ্ছে..."
    }
};

// ==================== CITIES LIST ====================
const cities = [
    "Dhaka", "Chittagong", "Rajshahi", "Khulna", "Sylhet",
    "Rangpur", "Barishal", "Comilla", "Gazipur", "Narayanganj",
    "Mymensingh", "Bogra", "Cox's Bazar", "Jessore", "Dinajpur",
    "Brahmanbaria", "Savar", "Tangail", "Narsingdi", "Saidpur",
    "Jamalpur", "Rangamati", "Pabna", "Tongi", "Chandpur",
    "Nawabganj", "Kushtia", "Faridpur", "Habiganj", "Satkhira",
    "Kishoreganj", "Feni", "Netrokona", "Sirajganj", "Manikganj",
    "Munshiganj", "Naogaon", "Kurigram", "Meherpur", "Joypurhat",
    "Moulvibazar", "Sunamganj", "Madaripur", "Gopalganj", "Shariatpur",
    "Rajbari", "Magura", "Jhenaidah", "Narail", "Chuadanga",
    "Bagerhat", "Patuakhali", "Barguna", "Pirojpur", "Jhalokati",
    "Bhola", "Lakshmipur", "Noakhali", "Khagrachari", "Bandarban"
];

// ==================== APP STATE ====================
const state = {
    currentLang: 'en',
    currentSection: 'home',
    currentUser: null,
    userRole: null,
    isEditing: false,
    currentRequestId: null,
    previousSection: 'home',
    isLoading: false
};

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    // Load saved language preference
    const savedLang = localStorage.getItem('hadiHealthcareLang') || 'en';
    state.currentLang = savedLang;
    
    // Initialize UI
    initLanguageToggle();
    initAuthForms();
    initCitySearch();
    initPatientDashboard();
    initHelperDashboard();
    initNavigation();
    initDisclaimerNav();
    
    // Apply translations
    applyTranslations();
    updateLanguageToggle();
    
    // Listen for auth state changes
    auth.onAuthStateChanged(handleAuthStateChange);
});

// ==================== FIREBASE AUTH STATE LISTENER ====================
/**
 * Handle authentication state changes
 * @param {Object} user - Firebase user object
 */
async function handleAuthStateChange(user) {
    if (user) {
        // User is signed in
        try {
            // Get user data from Firestore
            const userDoc = await db.collection('users').doc(user.uid).get();
            
            if (userDoc.exists) {
                const userData = userDoc.data();
                state.currentUser = {
                    uid: user.uid,
                    email: user.email,
                    name: userData.name,
                    role: userData.role
                };
                state.userRole = userData.role;
                
                updateUserUI();
                
                // Navigate to appropriate dashboard if on auth page
                if (state.currentSection === 'auth') {
                    if (state.userRole === 'patient') {
                        showSection('patientDashboard');
                        loadPatientRequest();
                    } else {
                        showSection('helperDashboard');
                    }
                }
            }
        } catch (error) {
            console.error('Error fetching user data:', error);
        }
    } else {
        // User is signed out
        state.currentUser = null;
        state.userRole = null;
        updateUserUI();
    }
}

// ==================== LANGUAGE SYSTEM ====================
/**
 * Initialize language toggle buttons
 */
function initLanguageToggle() {
    const langBtns = document.querySelectorAll('.lang-btn');
    
    langBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.dataset.lang;
            setLanguage(lang);
        });
    });
}

/**
 * Set the active language
 * @param {string} lang - Language code ('en' or 'bn')
 */
function setLanguage(lang) {
    state.currentLang = lang;
    localStorage.setItem('hadiHealthcareLang', lang);
    
    // Update body class for Bangla font
    if (lang === 'bn') {
        document.body.classList.add('lang-bn');
    } else {
        document.body.classList.remove('lang-bn');
    }
    
    applyTranslations();
    updateLanguageToggle();
}

/**
 * Update the language toggle buttons UI
 */
function updateLanguageToggle() {
    const langBtns = document.querySelectorAll('.lang-btn');
    
    langBtns.forEach(btn => {
        if (btn.dataset.lang === state.currentLang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

/**
 * Apply translations to all text elements
 */
function applyTranslations() {
    const elements = document.querySelectorAll('[data-text]');
    
    elements.forEach(el => {
        const key = el.dataset.text;
        const translation = translations[state.currentLang][key];
        
        if (translation) {
            el.textContent = translation;
        }
    });
}

/**
 * Get translation for a key
 * @param {string} key - Translation key
 * @returns {string} Translated text
 */
function t(key) {
    return translations[state.currentLang][key] || key;
}

// ==================== SECTION NAVIGATION ====================
/**
 * Initialize navigation buttons
 */
function initNavigation() {
    // Need Help button
    document.getElementById('needHelpBtn').addEventListener('click', function() {
        if (state.currentUser && state.userRole === 'patient') {
            showSection('patientDashboard');
        } else if (state.currentUser && state.userRole === 'helper') {
            showNotification('You are registered as a helper. Please create a patient account to post requests.', 'warning');
        } else {
            state.previousSection = 'home';
            showSection('auth');
            setTimeout(() => {
                const patientRadio = document.querySelector('input[name="role"][value="patient"]');
                if (patientRadio) patientRadio.checked = true;
            }, 100);
        }
    });
    
    // Want to Help button
    document.getElementById('wantHelpBtn').addEventListener('click', function() {
        if (state.currentUser && state.userRole === 'helper') {
            showSection('helperDashboard');
        } else if (state.currentUser && state.userRole === 'patient') {
            showNotification('You are registered as a patient. Please create a helper account to assist others.', 'warning');
        } else {
            state.previousSection = 'home';
            showSection('auth');
            setTimeout(() => {
                const helperRadio = document.querySelector('input[name="role"][value="helper"]');
                if (helperRadio) helperRadio.checked = true;
            }, 100);
        }
    });
    
    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', logout);
}

/**
 * Show a specific section
 * @param {string} sectionId - ID of the section to show
 */
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        state.currentSection = sectionId;
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// ==================== AUTHENTICATION ====================
/**
 * Initialize authentication forms
 */
function initAuthForms() {
    // Tab switching
    const authTabs = document.querySelectorAll('.auth-tab');
    authTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            switchAuthTab(tabName);
        });
    });
    
    // Login form submission
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    
    // Signup form submission
    document.getElementById('signupForm').addEventListener('submit', handleSignup);
}

/**
 * Switch between login and signup tabs
 * @param {string} tabName - 'login' or 'signup'
 */
function switchAuthTab(tabName) {
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.tab === tabName);
    });
    
    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.remove('active');
    });
    
    if (tabName === 'login') {
        document.getElementById('loginForm').classList.add('active');
    } else {
        document.getElementById('signupForm').classList.add('active');
    }
    
    clearFormErrors();
}

/**
 * Handle login form submission
 * @param {Event} e - Form submit event
 */
async function handleLogin(e) {
    e.preventDefault();
    clearFormErrors();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    let isValid = true;
    
    // Validate email
    if (!email) {
        showError('loginEmailError', t('emailRequired'));
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('loginEmailError', t('emailInvalid'));
        isValid = false;
    }
    
    // Validate password
    if (!password) {
        showError('loginPasswordError', t('passwordRequired'));
        isValid = false;
    }
    
    if (isValid) {
        setLoading(true);
        
        try {
            // Sign in with Firebase
            const userCredential = await auth.signInWithEmailAndPassword(email, password);
            
            // Get user role from Firestore
            const userDoc = await db.collection('users').doc(userCredential.user.uid).get();
            
            if (userDoc.exists) {
                const userData = userDoc.data();
                state.currentUser = {
                    uid: userCredential.user.uid,
                    email: email,
                    name: userData.name,
                    role: userData.role
                };
                state.userRole = userData.role;
                
                updateUserUI();
                
                // Navigate to appropriate dashboard
                if (userData.role === 'patient') {
                    showSection('patientDashboard');
                    loadPatientRequest();
                } else {
                    showSection('helperDashboard');
                }
                
                // Clear form
                document.getElementById('loginForm').reset();
            }
        } catch (error) {
            console.error('Login error:', error);
            
            // Show appropriate error message
            if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
                showError('loginPasswordError', t('loginError'));
            } else if (error.code === 'auth/too-many-requests') {
                showError('loginPasswordError', 'Too many attempts. Please try again later.');
            } else {
                showError('loginPasswordError', error.message);
            }
        } finally {
            setLoading(false);
        }
    }
}

/**
 * Handle signup form submission
 * @param {Event} e - Form submit event
 */
async function handleSignup(e) {
    e.preventDefault();
    clearFormErrors();
    
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    const role = document.querySelector('input[name="role"]:checked');
    
    let isValid = true;
    
    // Validate name
    if (!name) {
        showError('signupNameError', t('nameRequired'));
        isValid = false;
    }
    
    // Validate email
    if (!email) {
        showError('signupEmailError', t('emailRequired'));
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('signupEmailError', t('emailInvalid'));
        isValid = false;
    }
    
    // Validate password
    if (!password) {
        showError('signupPasswordError', t('passwordRequired'));
        isValid = false;
    } else if (password.length < 6) {
        showError('signupPasswordError', t('passwordMin'));
        isValid = false;
    }
    
    // Validate confirm password
    if (password !== confirmPassword) {
        showError('signupConfirmPasswordError', t('passwordMatch'));
        isValid = false;
    }
    
    // Validate role
    if (!role) {
        showError('signupRoleError', t('roleRequired'));
        isValid = false;
    }
    
    if (isValid) {
        setLoading(true);
        
        try {
            // Create user with Firebase Auth
            const userCredential = await auth.createUserWithEmailAndPassword(email, password);
            
            // Store additional user data in Firestore
            await db.collection('users').doc(userCredential.user.uid).set({
                name: name,
                email: email,
                role: role.value,
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });
            
            state.currentUser = {
                uid: userCredential.user.uid,
                email: email,
                name: name,
                role: role.value
            };
            state.userRole = role.value;
            
            updateUserUI();
            
            // Navigate to appropriate dashboard
            if (role.value === 'patient') {
                showSection('patientDashboard');
            } else {
                showSection('helperDashboard');
            }
            
            // Clear form
            document.getElementById('signupForm').reset();
            
            showNotification('Account created successfully!', 'success');
            
        } catch (error) {
            console.error('Signup error:', error);
            
            if (error.code === 'auth/email-already-in-use') {
                showError('signupEmailError', t('emailExists'));
            } else if (error.code === 'auth/weak-password') {
                showError('signupPasswordError', t('passwordMin'));
            } else {
                showError('signupEmailError', t('signupError'));
            }
        } finally {
            setLoading(false);
        }
    }
}

/**
 * Log out the current user
 */
async function logout() {
    try {
        await auth.signOut();
        
        state.currentUser = null;
        state.userRole = null;
        
        // Clear forms
        document.getElementById('loginForm').reset();
        document.getElementById('signupForm').reset();
        document.getElementById('requestForm').reset();
        
        updateUserUI();
        showSection('home');
        
        showNotification('Logged out successfully', 'success');
    } catch (error) {
        console.error('Logout error:', error);
        showNotification('Error logging out', 'error');
    }
}

/**
 * Update UI based on user login state
 */
function updateUserUI() {
    const userMenu = document.getElementById('userMenu');
    const userName = document.getElementById('userName');
    
    if (state.currentUser) {
        userMenu.classList.remove('hidden');
        userName.textContent = state.currentUser.name;
    } else {
        userMenu.classList.add('hidden');
    }
}

// ==================== CITY SEARCH ====================
/**
 * Initialize city search functionality
 */
function initCitySearch() {
    const treatmentCityInput = document.getElementById('treatmentCity');
    const treatmentCitySuggestions = document.getElementById('treatmentCitySuggestions');
    
    setupCitySearch(treatmentCityInput, treatmentCitySuggestions);
    
    const helperCityInput = document.getElementById('helperCitySearch');
    const helperCitySuggestions = document.getElementById('helperCitySuggestions');
    
    setupCitySearch(helperCityInput, helperCitySuggestions, true);
}

/**
 * Set up city search for an input field
 */
function setupCitySearch(input, suggestionsContainer, isHelper = false) {
    input.addEventListener('input', function() {
        const query = this.value.trim().toLowerCase();
        
        if (query.length === 0) {
            suggestionsContainer.classList.remove('active');
            return;
        }
        
        const matches = cities.filter(city => 
            city.toLowerCase().includes(query)
        );
        
        if (matches.length > 0) {
            renderCitySuggestions(matches, suggestionsContainer, input, isHelper);
        } else {
            suggestionsContainer.classList.remove('active');
        }
    });
    
    document.addEventListener('click', function(e) {
        if (!input.contains(e.target) && !suggestionsContainer.contains(e.target)) {
            suggestionsContainer.classList.remove('active');
        }
    });
    
    input.addEventListener('keydown', function(e) {
        const suggestions = suggestionsContainer.querySelectorAll('.city-suggestion');
        const current = suggestionsContainer.querySelector('.city-suggestion.selected');
        
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (!current) {
                suggestions[0]?.classList.add('selected');
            } else {
                const next = current.nextElementSibling;
                if (next) {
                    current.classList.remove('selected');
                    next.classList.add('selected');
                    next.scrollIntoView({ block: 'nearest' });
                }
            }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (current) {
                const prev = current.previousElementSibling;
                if (prev) {
                    current.classList.remove('selected');
                    prev.classList.add('selected');
                    prev.scrollIntoView({ block: 'nearest' });
                }
            }
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (current) {
                current.click();
            }
        } else if (e.key === 'Escape') {
            suggestionsContainer.classList.remove('active');
        }
    });
}

/**
 * Render city suggestions
 */
function renderCitySuggestions(matches, container, input, isHelper) {
    container.innerHTML = matches.map(city => 
        `<div class="city-suggestion" data-city="${city}">${city}</div>`
    ).join('');
    
    container.classList.add('active');
    
    container.querySelectorAll('.city-suggestion').forEach(item => {
        item.addEventListener('click', function() {
            const city = this.dataset.city;
            input.value = city;
            container.classList.remove('active');
            
            if (isHelper) {
                selectHelperCity(city);
            }
        });
    });
}

// ==================== PATIENT DASHBOARD ====================
/**
 * Initialize patient dashboard
 */
function initPatientDashboard() {
    const requestForm = document.getElementById('requestForm');
    const updateBtn = document.getElementById('updateRequestBtn');
    const cancelBtn = document.getElementById('cancelEditBtn');
    const editBtn = document.getElementById('editRequestBtn');
    const deleteBtn = document.getElementById('deleteRequestBtn');
    
    requestForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (state.isEditing) {
            updatePatientRequest();
        } else {
            submitPatientRequest();
        }
    });
    
    updateBtn.addEventListener('click', updatePatientRequest);
    cancelBtn.addEventListener('click', cancelEdit);
    editBtn.addEventListener('click', editPatientRequest);
    deleteBtn.addEventListener('click', deletePatientRequest);
}

/**
 * Submit a new patient request to Firebase
 */
async function submitPatientRequest() {
    clearFormErrors();
    
    const name = document.getElementById('patientName').value.trim();
    const city = document.getElementById('treatmentCity').value.trim();
    const description = document.getElementById('helpDescription').value.trim();
    const phone = document.getElementById('patientPhone').value.trim();
    
    let isValid = true;
    
    if (!name) {
        showError('patientNameError', t('nameRequired'));
        isValid = false;
    }
    
    if (!city || !cities.includes(city)) {
        showError('treatmentCityError', t('cityRequired'));
        isValid = false;
    }
    
    if (!description) {
        showError('helpDescriptionError', t('descriptionRequired'));
        isValid = false;
    }
    
    if (!phone) {
        showError('patientPhoneError', t('phoneRequired'));
        isValid = false;
    } else if (!isValidPhone(phone)) {
        showError('patientPhoneError', t('phoneInvalid'));
        isValid = false;
    }
    
    if (isValid && state.currentUser) {
        setLoading(true);
        
        try {
            // Check if user already has a request
            const existingRequest = await db.collection('requests')
                .where('userId', '==', state.currentUser.uid)
                .limit(1)
                .get();
            
            if (!existingRequest.empty) {
                showNotification('You already have an active request. Please edit or delete it first.', 'warning');
                setLoading(false);
                return;
            }
            
            // Add request to Firestore
            const docRef = await db.collection('requests').add({
                userId: state.currentUser.uid,
                userEmail: state.currentUser.email,
                name: name,
                city: city,
                description: description,
                phone: phone,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                status: 'active'
            });
            
            // Display the request
            displayMyRequest({
                id: docRef.id,
                name: name,
                city: city,
                description: description,
                phone: phone
            });
            
            state.currentRequestId = docRef.id;
            
            document.getElementById('requestForm').reset();
            showNotification(t('requestPosted'), 'success');
            
        } catch (error) {
            console.error('Error submitting request:', error);
            showNotification('Error submitting request. Please try again.', 'error');
        } finally {
            setLoading(false);
        }
    }
}

/**
 * Load patient's existing request from Firebase
 */
async function loadPatientRequest() {
    if (!state.currentUser) return;
    
    try {
        const querySnapshot = await db.collection('requests')
            .where('userId', '==', state.currentUser.uid)
            .limit(1)
            .get();
        
        if (!querySnapshot.empty) {
            const doc = querySnapshot.docs[0];
            const data = doc.data();
            
            state.currentRequestId = doc.id;
            
            displayMyRequest({
                id: doc.id,
                name: data.name,
                city: data.city,
                description: data.description,
                phone: data.phone
            });
        }
    } catch (error) {
        console.error('Error loading request:', error);
    }
}

/**
 * Edit the patient's request
 */
async function editPatientRequest() {
    if (!state.currentRequestId) return;
    
    try {
        const doc = await db.collection('requests').doc(state.currentRequestId).get();
        
        if (doc.exists) {
            const data = doc.data();
            state.isEditing = true;
            
            document.getElementById('patientName').value = data.name;
            document.getElementById('treatmentCity').value = data.city;
            document.getElementById('helpDescription').value = data.description;
            document.getElementById('patientPhone').value = data.phone;
            
            document.getElementById('submitRequestBtn').classList.add('hidden');
            document.getElementById('updateRequestBtn').classList.remove('hidden');
            document.getElementById('cancelEditBtn').classList.remove('hidden');
            
            document.getElementById('requestForm').scrollIntoView({ behavior: 'smooth' });
        }
    } catch (error) {
        console.error('Error loading request for edit:', error);
        showNotification('Error loading request', 'error');
    }
}

/**
 * Update the patient's request in Firebase
 */
async function updatePatientRequest() {
    clearFormErrors();
    
    const name = document.getElementById('patientName').value.trim();
    const city = document.getElementById('treatmentCity').value.trim();
    const description = document.getElementById('helpDescription').value.trim();
    const phone = document.getElementById('patientPhone').value.trim();
    
    let isValid = true;
    
    if (!name) {
        showError('patientNameError', t('nameRequired'));
        isValid = false;
    }
    
    if (!city || !cities.includes(city)) {
        showError('treatmentCityError', t('cityRequired'));
        isValid = false;
    }
    
    if (!description) {
        showError('helpDescriptionError', t('descriptionRequired'));
        isValid = false;
    }
    
    if (!phone) {
        showError('patientPhoneError', t('phoneRequired'));
        isValid = false;
    } else if (!isValidPhone(phone)) {
        showError('patientPhoneError', t('phoneInvalid'));
        isValid = false;
    }
    
    if (isValid && state.currentRequestId) {
        setLoading(true);
        
        try {
            await db.collection('requests').doc(state.currentRequestId).update({
                name: name,
                city: city,
                description: description,
                phone: phone,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            });
            
            displayMyRequest({
                id: state.currentRequestId,
                name: name,
                city: city,
                description: description,
                phone: phone
            });
            
            cancelEdit();
            showNotification(t('requestUpdated'), 'success');
            
        } catch (error) {
            console.error('Error updating request:', error);
            showNotification('Error updating request', 'error');
        } finally {
            setLoading(false);
        }
    }
}

/**
 * Cancel editing mode
 */
function cancelEdit() {
    state.isEditing = false;
    document.getElementById('requestForm').reset();
    
    document.getElementById('submitRequestBtn').classList.remove('hidden');
    document.getElementById('updateRequestBtn').classList.add('hidden');
    document.getElementById('cancelEditBtn').classList.add('hidden');
}

/**
 * Delete the patient's request from Firebase
 */
async function deletePatientRequest() {
    const confirmMessage = state.currentLang === 'en' 
        ? 'Are you sure you want to delete your request?' 
        : 'আপনি কি নিশ্চিত যে আপনি আপনার অনুরোধ মুছতে চান?';
    
    if (confirm(confirmMessage) && state.currentRequestId) {
        setLoading(true);
        
        try {
            await db.collection('requests').doc(state.currentRequestId).delete();
            
            state.currentRequestId = null;
            
            document.getElementById('myRequestCard').classList.add('hidden');
            document.getElementById('noRequestState').classList.remove('hidden');
            cancelEdit();
            
            showNotification(t('requestDeleted'), 'success');
            
        } catch (error) {
            console.error('Error deleting request:', error);
            showNotification('Error deleting request', 'error');
        } finally {
            setLoading(false);
        }
    }
}

/**
 * Display the patient's request in the UI
 */
function displayMyRequest(request) {
    const card = document.getElementById('myRequestCard');
    const noRequestState = document.getElementById('noRequestState');
    
    document.getElementById('myRequestCity').textContent = request.city;
    document.getElementById('myRequestName').textContent = request.name;
    document.getElementById('myRequestDescription').textContent = request.description;
    document.getElementById('myRequestPhone').textContent = request.phone;
    
    noRequestState.classList.add('hidden');
    card.classList.remove('hidden');
}

// ==================== HELPER DASHBOARD ====================
/**
 * Initialize helper dashboard
 */
function initHelperDashboard() {
    const clearSearchBtn = document.getElementById('clearCitySearch');
    
    clearSearchBtn.addEventListener('click', function() {
        document.getElementById('helperCitySearch').value = '';
        document.getElementById('selectedCityDisplay').classList.add('hidden');
        document.getElementById('searchPromptState').classList.remove('hidden');
        document.getElementById('noResultsState').classList.add('hidden');
        document.getElementById('requestsGrid').classList.add('hidden');
        document.getElementById('requestCount').textContent = '';
    });
}

/**
 * Select a city and fetch matching requests from Firebase
 */
async function selectHelperCity(city) {
    document.getElementById('selectedCityDisplay').classList.remove('hidden');
    document.getElementById('selectedCityName').textContent = city;
    
    setLoading(true);
    
    try {
        // Query Firestore for requests in this city
        const querySnapshot = await db.collection('requests')
            .where('city', '==', city)
            .where('status', '==', 'active')
            .get();
        
        const cityRequests = [];
        querySnapshot.forEach(doc => {
            cityRequests.push({
                id: doc.id,
                ...doc.data()
            });
        });
        
        const searchPrompt = document.getElementById('searchPromptState');
        const noResults = document.getElementById('noResultsState');
        const grid = document.getElementById('requestsGrid');
        const countEl = document.getElementById('requestCount');
        
        searchPrompt.classList.add('hidden');
        
        if (cityRequests.length === 0) {
            noResults.classList.remove('hidden');
            grid.classList.add('hidden');
            countEl.textContent = '';
        } else {
            noResults.classList.add('hidden');
            grid.classList.remove('hidden');
            countEl.textContent = `${cityRequests.length} ${t('requestsFound')}`;
            
            renderHelperRequestCards(cityRequests);
        }
        
    } catch (error) {
        console.error('Error fetching requests:', error);
        showNotification('Error loading requests', 'error');
    } finally {
        setLoading(false);
    }
}

/**
 * Render request cards for helpers
 */
function renderHelperRequestCards(requests) {
    const grid = document.getElementById('requestsGrid');
    
    grid.innerHTML = requests.map(request => `
        <div class="helper-request-card">
            <div class="request-header">
                <span class="request-city">${escapeHtml(request.city)}</span>
                <span class="request-status active">${t('activeStatus')}</span>
            </div>
            <h3 class="request-name">${escapeHtml(request.name)}</h3>
            <p class="request-description">${escapeHtml(request.description)}</p>
            <div class="request-phone">
                <span class="phone-icon">📞</span>
                <span>${escapeHtml(request.phone)}</span>
            </div>
            <a href="tel:${escapeHtml(request.phone)}" class="btn btn-primary call-patient-btn">
                ${t('callPatient')}
            </a>
        </div>
    `).join('');
}

// ==================== DISCLAIMER NAVIGATION ====================
/**
 * Initialize disclaimer section navigation
 */
function initDisclaimerNav() {
    const backBtn = document.getElementById('disclaimerBackBtn');
    
    backBtn.addEventListener('click', function() {
        if (state.currentUser) {
            if (state.userRole === 'patient') {
                showSection('patientDashboard');
            } else {
                showSection('helperDashboard');
            }
        } else {
            showSection('home');
        }
    });
}

// ==================== UTILITY FUNCTIONS ====================
/**
 * Show error message
 */
function showError(elementId, message) {
    const errorEl = document.getElementById(elementId);
    if (errorEl) {
        errorEl.textContent = message;
    }
    
    const inputId = elementId.replace('Error', '');
    const input = document.getElementById(inputId);
    if (input) {
        input.classList.add('error');
    }
}

/**
 * Clear all form errors
 */
function clearFormErrors() {
    document.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
    });
    
    document.querySelectorAll('.error').forEach(el => {
        el.classList.remove('error');
    });
}

/**
 * Validate email format
 */
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Validate phone number format
 */
function isValidPhone(phone) {
    const digits = phone.replace(/\D/g, '');
    return digits.length >= 8;
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Set loading state
 */
function setLoading(isLoading) {
    state.isLoading = isLoading;
    
    // Disable/enable all buttons during loading
    const buttons = document.querySelectorAll('button[type="submit"], .btn-primary, .btn-secondary');
    buttons.forEach(btn => {
        btn.disabled = isLoading;
    });
    
    // You can add a loading spinner here if desired
}

/**
 * Show notification message
 */
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">×</button>
    `;
    
    const bgColor = type === 'success' ? '#00cc66' : type === 'error' ? '#ff4444' : '#ffaa00';
    
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 1rem;
        z-index: 1001;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        max-width: 90%;
    `;
    
    if (!document.getElementById('notificationStyles')) {
        const style = document.createElement('style');
        style.id = 'notificationStyles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    notification.querySelector('button').style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

