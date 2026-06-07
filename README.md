# JCAyaan (Pvt) Limited — Website

Premium curtain e-commerce website. Fully static — host free on **GitHub Pages**.

---

## 🚀 GitHub Pages Setup (Step by Step)

1. Go to [github.com](https://github.com) → Sign in → **New Repository**
2. Name it: `jcayaan-website` (or anything you like)
3. Set to **Public**, click **Create repository**
4. Upload **all files** from this folder (drag & drop)
5. Go to **Settings → Pages → Source → main branch → / (root)**
6. Click **Save** — your site will be live at:
   `https://yourusername.github.io/jcayaan-website`

---

## 🔐 Admin Panel

**URL:** `https://yoursite.com/admin.html`

| Field    | Value        |
|----------|--------------|
| Username | `jcayaan`    |
| Password | `Admin@2024` |

**To change password:** Open `js/products.js` → find `ADMIN_PASS` → change the value.

---

## 📦 Admin Features

- ✅ Add new products (name, category, price, image, description)
- ✅ Edit any product
- ✅ Delete products
- ✅ Mark/unmark as Featured (shows on homepage)
- ✅ Toggle In Stock / Out of Stock
- ✅ Search & filter products
- ✅ Reset to demo products

---

## 📸 How to Add Product Images

Since GitHub Pages is static, images are added by URL:

1. Take photo of your curtain
2. Go to **[imgbb.com](https://imgbb.com)** (free, no account needed)
3. Upload your photo → click **Direct links** → copy the **BBCode** URL
4. In Admin Panel → Add/Edit Product → paste URL in **Image URL** field

**Or use Google Drive:**
1. Upload photo to Google Drive
2. Right-click → Share → Anyone with the link
3. Get the file ID from the share URL
4. Use: `https://drive.google.com/uc?id=YOUR_FILE_ID`

---

## 📱 WhatsApp Integration

Every product has a WhatsApp order button that auto-sends:
```
Hello JCAyaan! 👋
I'm interested in: [Product Name]
Price: Rs. [Price]
Please send more details.
```

**To change WhatsApp number:** Open `js/products.js` → find `WA_NUMBER` → update.

---

## 📁 File Structure

```
jcayaan-website/
├── index.html          ← Homepage
├── shop.html           ← All products + category filter
├── product.html        ← Single product detail
├── gallery.html        ← Photo gallery
├── about.html          ← About Us
├── contact.html        ← Contact + FAQ
├── admin.html          ← Admin login
├── admin/
│   └── dashboard.html  ← Admin product management
├── css/
│   └── style.css       ← All styles
├── js/
│   ├── products.js     ← Data layer + utilities
│   └── admin.js        ← Admin CRUD logic
└── images/
    └── logo.png        ← Your logo
```

---

## ⚙️ Customisation

| What to change | Where |
|---|---|
| WhatsApp number | `js/products.js` → `WA_NUMBER` |
| Admin password | `js/products.js` → `ADMIN_PASS` |
| Facebook page links | All HTML files → `61586693186094` / `61556595104092` |
| Business address | All HTML files → footer section |
| Email | All HTML files → `jcakiribathgoda@gmail.com` |
| Phone | All HTML files → `+94 77 024 0000` |

---

## 📞 Support

**JCAyaan (Pvt) Limited**
- 📍 128/1, Kelaniya, Sri Lanka 11600
- 📱 +94 74 011 2230 (WhatsApp)
- 📞 +94 77 024 0000
- 📧 jcakiribathgoda@gmail.com
- 🌐 [ECurtains FB](https://web.facebook.com/profile.php?id=61586693186094)
- 🌐 [Curtains.LK FB](https://web.facebook.com/profile.php?id=61556595104092)
