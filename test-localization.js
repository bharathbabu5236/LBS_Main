// Test script to verify localization is working
import { t, setLanguage } from '../src/localization/i18n';

// Test English (default)
console.log('Testing English:');
console.log('signup:', t('signup'));
console.log('full_name:', t('full_name'));
console.log('email:', t('email'));

// Test Hindi
console.log('\nTesting Hindi:');
setLanguage('hi');
console.log('signup:', t('signup'));
console.log('full_name:', t('full_name'));
console.log('email:', t('email'));

// Test Telugu
console.log('\nTesting Telugu:');
setLanguage('te');
console.log('signup:', t('signup'));
console.log('full_name:', t('full_name'));
console.log('email:', t('email'));

// Test fallback to English
console.log('\nTesting fallback to English:');
setLanguage('unknown');
console.log('signup:', t('signup'));
console.log('full_name:', t('full_name'));
console.log('email:', t('email'));
