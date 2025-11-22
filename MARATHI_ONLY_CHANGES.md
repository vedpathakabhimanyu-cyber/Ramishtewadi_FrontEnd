# Marathi-Only Website Changes

## Overview

Converted the website from bilingual (Marathi/English) to Marathi-only by removing the translations system and using direct Marathi text throughout the application.

## Changes Made

### 1. Removed Translations Folder

- Deleted `/translations` folder containing all translation files
- Removed: about.ts, common.ts, contact.ts, departments.ts, gallery.ts, home.ts, index.ts, news.ts, schemes.ts, services.ts

### 2. Updated LanguageContext (contexts/LanguageContext.tsx)

**Before:**

- Had `t(key)` translation function
- Supported language switching between "mr" and "en"
- Import from translations folder

**After:**

- Simplified to only export language type as "mr"
- Removed translation function `t`
- No dependencies on translations folder
- Context only provides `language: "mr"` for reference

### 3. Updated Components

#### Header.tsx

- Removed `useLanguage` import
- Changed from `{t("header.title")}` to direct Marathi text: "ग्रामपंचायत कोळे"
- Changed from `{t("header.Taluka")}` to "तालुका: मुळशी"
- Changed from `{t("header.district")}` to "जिल्हा: पुणे"

#### TopBar.tsx

- Removed `useLanguage` import
- Already using direct Marathi text "महाराष्ट्र सरकार"
- No changes needed for phone/email (already hardcoded)

#### Officials.tsx

- Removed `useLanguage` and `t` function
- Changed from `{t("officials.title")}` to "प्रतिनिधी"
- All loading and link text now in direct Marathi
- Uses only `official.name` and `official.position` (Marathi fields from API)

#### Gallery.tsx (Component)

- Removed `useLanguage` import and `t` function
- Changed from `{t("gallery.title")}` to "फोटो गॅलरी"
- Changed from `{t("gallery.viewFull")}` to "संपूर्ण गॅलरी पहा"
- All text now in direct Marathi

#### Gallery Page (app/gallery/page.tsx)

- Removed `useLanguage` import
- Changed from `{t("gallery.photoGallery")}` to "फोटो गॅलरी"
- Updated category names to direct Marathi:
  - "सर्व फोटो", "कार्यक्रम", "विकास", "योजना", "सण", "कार्यालय"
- Uses only `image.caption` (Marathi field from API)
- Date formatting fixed to `"mr-IN"` locale

### 4. Remaining Components to Update

The following components still use `useLanguage` and need to be updated:

#### High Priority (User-Facing Pages):

1. **Hero.tsx** - Hero section with slides and search
2. **Navigation.tsx** - Main navigation menu
3. **News.tsx** - News section
4. **Schemes.tsx** - Schemes section
5. **Departments.tsx** - Departments section
6. **Helpline.tsx** - Emergency helpline numbers
7. **ImportantLinks.tsx** - Important links section
8. **Footer.tsx** - Footer with links and info

#### Pages:

1. **app/services/page.tsx** - Services page
2. **app/news/page.tsx** - News listing page
3. **app/contact/page.tsx** - Contact page
4. **app/announcements/page.tsx** - Announcements page
5. **app/about/page.tsx** - About page
6. **app/about/introduction/page.tsx** - Introduction page
7. **app/about/administration/page.tsx** - Administration page

## API Integration

The website fetches dynamic data from backend API:

- Officials data from `/api/website/officials`
- Gallery images from `/api/website/gallery`
- All data uses Marathi fields (name, position, caption, etc.)

## Next Steps

1. Update remaining components to use direct Marathi text
2. Remove all `t()` function calls
3. Replace translation keys with actual Marathi text
4. Test all pages to ensure proper display
5. Update any hardcoded English text to Marathi

## Translation Key to Marathi Text Reference

Common translations used:

- `nav.home` → "मुख्यपृष्ठ"
- `nav.about` → "आमच्याबद्दल"
- `nav.services` → "सेवा"
- `nav.contact` → "संपर्क"
- `nav.gallery` → "गॅलरी"
- `footer.copyright` → "© 2024 ग्रामपंचायत कोळे. सर्व हक्क राखीव."
- `footer.quickLinks` → "द्रुत दुवे"
- `footer.importantLinks` → "महत्त्वाचे दुवे"
- `helpline.title` → "आपत्कालीन हेल्पलाईन"
- `schemes.title` → "योजना व लाभार्थी"
- `departments.title` → "विभाग"
- `news.title` → "ताज्या बातम्या"

## Benefits of Marathi-Only Approach

1. **Simpler codebase** - No translation management overhead
2. **Better performance** - No translation lookups at runtime
3. **Easier maintenance** - Direct text is easier to update
4. **Focused user experience** - All content in native language
5. **Smaller bundle size** - No translation files to load
6. **Faster development** - No need to maintain dual language content
