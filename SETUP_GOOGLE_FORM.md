# LuxeEstate - Google Sheet Form Integration Guide

## Overview
The website has been optimized and includes a dedicated property inquiry form section that uses Google Forms to submit data directly to a Google Sheet.

## How to Integrate Your Google Form

### Step 1: Create a Google Form
1. Go to [forms.google.com](https://forms.google.com)
2. Click "Create" and select "Blank form"
3. Add your desired fields:
   - Full Name (Short answer)
   - Email Address (Email)
   - Phone Number (Short answer)
   - Property Interest (Multiple choice or dropdown)
   - Message/Requirements (Paragraph)
   - Any additional fields you need

### Step 2: Get the Embed Code
1. In your Google Form, click the "Send" button (top right)
2. Click the embed icon `</>`
3. Copy the iframe code

### Step 3: Extract the Form ID
From the iframe src, you'll see a URL like:
```
https://docs.google.com/forms/d/YOUR_FORM_ID/viewform?embedded=true
```

Copy the `YOUR_FORM_ID` value

### Step 4: Update the HTML
1. Open `index.html` in your editor
2. Find the Google Form section (around line 540-565)
3. Replace `YOUR_GOOGLE_FORM_ID` in this line:
```html
src="https://docs.google.com/forms/d/YOUR_GOOGLE_FORM_ID/viewform?embedded=true"
```

Replace with your actual form ID:
```html
src="https://docs.google.com/forms/d/1a2b3c4d5e6f7g8h9i0/viewform?embedded=true"
```

### Step 5: Verify Your Google Sheet
1. When your form is published, Google creates a linked spreadsheet
2. Each form submission will automatically appear in this sheet
3. View responses: In your Google Form, click "Responses" → "View in Sheets"

## Features Included

✅ Responsive Google Form embedding
✅ Mobile-optimized form display
✅ Auto-adjusted height on smaller screens
✅ Newsletter subscription (separate from form)
✅ Modal contact form (optional secondary channel)
✅ Fully optimized JavaScript (no Firebase required)
✅ Image fallback system
✅ Smooth scrolling animations
✅ Performance optimized code

## Form Submission Flow

1. User fills the embedded Google Form
2. User clicks "Submit"
3. Data is automatically saved to your connected Google Sheet
4. Form resets for next submission
5. You can set up email notifications in Google Forms settings

## Customization

### Change Form Size
Edit `styles.css` in the `.google-form-embed` class:
```css
.google-form-embed {
    height: 700px; /* Adjust height here */
}
```

### Responsive Heights
Mobile heights are adjusted in media queries:
- Tablet (768px): 600px height
- Mobile (480px): 500px height

## Optional: Connect to Zapier or Make

For advanced workflows:
1. Use Google Forms Zapier integration
2. Connect to email notifications
3. Auto-create CRM entries
4. Send Slack messages on new submissions
5. And much more!

## Support for Additional Forms

The website also includes:
- **Modal Contact Form** (for quick inquiries)
- **Newsletter Subscription** (for mailing list)

These can be connected to separate Google Forms or email services as needed.

## Performance Notes

- ✅ All Firebase code removed for lightweight deployment
- ✅ Minimal JavaScript dependencies
- ✅ Fast page load times
- ✅ Optimized animations (60fps)
- ✅ Mobile-first responsive design
- ✅ Image lazy loading support

## Next Steps

1. Create your Google Form
2. Update the form ID in index.html
3. Test the form submission
4. Customize fields as needed
5. Set up Google Sheet notifications (optional)

---
**Date Created:** February 14, 2026
**Version:** 1.0 - Optimized
**Status:** Ready for Google Forms Integration
