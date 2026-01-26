# Google Forms Setup Guide

## Contact Form
- **Short link**: https://forms.gle/SNW3PGXQtAQv9UcVA
- **Form ID**: `1FAIpQLSeQWqRt4D1ERlylvdAFidEcsIKkTtM3-0l2LzklhDJKduGv3Q`
- **FormResponse URL**: `https://docs.google.com/forms/d/e/1FAIpQLSeQWqRt4D1ERlylvdAFidEcsIKkTtM3-0l2LzklhDJKduGv3Q/formResponse`
- **View URL**: `https://forms.gle/SNW3PGXQtAQv9UcVA`

## Appointment Form
- **Short link**: https://forms.gle/4F8pK69F2rzrg4xa8
- **Form ID**: (need to extract from pre-filled link)
- **FormResponse URL**: (will be added after getting form ID)
- **View URL**: `https://forms.gle/4F8pK69F2rzrg4xa8`

## How to Get Entry IDs (Required)

### Method: Pre-filled Link (Easiest)

1. **For Contact Form**:
   - Open: https://forms.gle/SNW3PGXQtAQv9UcVA
   - Click the **⋮ (three dots)** menu → **Get pre-filled link**
   - Fill in sample data:
     - Full Name: `Test Name`
     - Email: `test@example.com`
     - Message: `Test message`
   - Click **Get link**
   - Copy the generated URL
   - The URL will look like: `https://docs.google.com/forms/d/e/.../viewform?entry.123456789=Test+Name&entry.987654321=test@example.com&entry.111222333=Test+message`
   - Extract the `entry.XXXXX` values from the URL

2. **For Appointment Form**:
   - Open: https://forms.gle/4F8pK69F2rzrg4xa8
   - Click **⋮ (three dots)** → **Get pre-filled link**
   - Fill in sample data for all fields
   - Click **Get link**
   - Copy the URL and extract all `entry.XXXXX` values

### What to Look For

The pre-filled URL will contain parameters like:
```
?entry.123456789=value1&entry.987654321=value2&entry.111222333=value3
```

Each `entry.XXXXX` corresponds to a field in your form.

## Field Mapping

### Contact Form (3 fields)
- `entry.XXXXX` → Full Name
- `entry.YYYYY` → Email Address
- `entry.ZZZZZ` → Message

### Appointment Form (6 fields)
- `entry.XXXXX` → Full Name
- `entry.YYYYY` → Email Address
- `entry.ZZZZZ` → Phone Number
- `entry.AAAAA` → Reason for Appointment
- `entry.BBBBB` → Date Preference
- `entry.CCCCC` → Message / Explanation

## Next Steps

1. Get pre-filled links for both forms
2. Extract all entry IDs
3. Update `.env` file with the correct values
4. Test the forms on your website
