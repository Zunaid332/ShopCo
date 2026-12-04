// Content for the footer's info pages (/info/:slug).
// The text is loosely based on how Bangladeshi online shops describe their
// policies. It is not legal advice.

const SUPPORT = {
  phone: '+880 1700-000000',
  email: 'support@shopco.example',
  hours: 'Saturday to Thursday, 10:00 AM – 8:00 PM',
  address: 'House 00, Road 00, Dhanmondi, Dhaka 1205, Bangladesh',
};

export const INFO_PAGES = {
  // Company
  about: {
    group: 'Company',
    title: 'About Us',
    intro: 'SHOP.CO is a Bangladeshi online clothing shop for everyday wear, festival outfits and local craft-inspired designs.',
    sections: [
      { h: 'Our story', p: 'We started in Dhaka with one idea: good-quality clothes at fair prices, delivered to every district of Bangladesh. Many of our designs are inspired by jamdani, nakshi kantha, alpona and rickshaw art.' },
      { h: 'What we stand for', list: [
        'Fair prices in Taka (৳), with VAT included',
        'Working with local tailors and weavers',
        'Honest product photos and size details',
        'Cash on Delivery everywhere in Bangladesh',
      ] },
      { h: 'Business information', list: [
        'Trade Licence: DEMO-000000 (Dhaka South City Corporation)',
        'Digital Business ID (DBID): DEMO-0000',
        `Office: ${SUPPORT.address}`,
      ] },
    ],
    cta: { label: 'Shop Now', to: '/shop' },
  },
  features: {
    group: 'Company',
    title: 'Features',
    intro: 'What you get when you shop with SHOP.CO.',
    sections: [
      { list: [
        'Delivery to all 64 districts for a flat ৳120',
        'Cash on Delivery: pay when your parcel arrives',
        'Easy returns within 7 days',
        'Promo codes for extra discounts on the cart page',
        'Track your orders from your account',
        'Customer support in Bangla and English',
      ] },
    ],
    cta: { label: 'Browse Products', to: '/shop?sort=popular' },
  },
  works: {
    group: 'Company',
    title: 'How It Works',
    intro: 'Ordering from SHOP.CO takes just a few steps.',
    sections: [
      { list: [
        '1. Pick your products, size and colour, then add them to the cart.',
        '2. Apply a promo code if you have one.',
        '3. At checkout, enter your name, phone number, district and address.',
        '4. We call you to confirm the order.',
        '5. Your parcel is shipped and you pay the delivery person in cash.',
      ] },
      { h: 'Order status', p: 'Every order moves through these steps: Pending → Confirmed → Shipped → Delivered. You can see the status in My Account.' },
    ],
    cta: { label: 'Start Shopping', to: '/shop' },
  },
  career: {
    group: 'Company',
    title: 'Career',
    intro: 'We are a small team in Dhaka and sometimes look for new people.',
    sections: [
      { h: 'Open positions', list: [
        'Customer Support Executive (Full-time, Dhaka)',
        'Social Media & Content Intern (Part-time)',
        'Delivery Coordinator (Full-time, Dhaka)',
      ] },
      { h: 'How to apply', p: `Send your CV to ${SUPPORT.email} with the job title in the subject line. We only contact shortlisted candidates.` },
    ],
  },

  // Help
  support: {
    group: 'Help',
    title: 'Customer Support',
    intro: 'Need help with an order, a size or a return? Contact us.',
    sections: [
      { h: 'Contact us', list: [
        `Phone: ${SUPPORT.phone}`,
        `Email: ${SUPPORT.email}`,
        `Hours: ${SUPPORT.hours}`,
        `Address: ${SUPPORT.address}`,
      ] },
      { h: 'Before you contact us', p: 'Please keep your order number ready. You can find it in My Account under "My orders".' },
      { h: 'Still not solved?', p: 'Under the Consumer Rights Protection Act, 2009 you can also file a complaint with the Directorate of National Consumer Rights Protection (DNCRP). Hotline: 16121.' },
    ],
  },
  delivery: {
    group: 'Help',
    title: 'Delivery Details',
    intro: 'We deliver to all 64 districts of Bangladesh.',
    sections: [
      { h: 'Delivery charge', p: 'A flat ৳120 per order, anywhere in Bangladesh.' },
      { h: 'Delivery time', list: [
        'Inside Dhaka city: 2–3 working days',
        'Outside Dhaka: 3–5 working days',
        'Remote and hill areas: up to 7 working days',
      ] },
      { p: 'Following the Digital Commerce Operation Guidelines, 2021, orders are delivered within 5 days in the same city and within 10 days in other areas.' },
      { h: 'At delivery', list: [
        'Check the parcel in front of the delivery person before paying.',
        'If the product is damaged or wrong, you can refuse it and pay nothing.',
        'Deliveries may be late during Eid, hartal or bad weather.',
      ] },
    ],
  },
  terms: {
    group: 'Help',
    title: 'Terms & Conditions',
    intro: 'By using this website and placing an order, you agree to these terms.',
    sections: [
      { h: '1. Orders', p: 'All orders are confirmed by phone. We may cancel an order if we cannot reach you, the product is out of stock, or the details look false.' },
      { h: '2. Prices', p: 'All prices are in Bangladeshi Taka (৳) and include VAT. Prices and offers can change without notice, but a confirmed order keeps its price.' },
      { h: '3. Payment', p: 'At the moment we only accept Cash on Delivery.' },
      { h: '4. Returns and refunds', list: [
        'You can return an item within 7 days of delivery if it is unused, unwashed and has its tags.',
        'Wrong, damaged or faulty items are replaced or refunded at no cost to you.',
        'Refunds are sent via bKash, Nagad or bank transfer within 10 working days.',
        'Items on clearance sale and innerwear cannot be returned.',
      ] },
      { h: '5. Accounts', p: 'You must be at least 18 years old to create an account, or use it with a parent or guardian. You are responsible for keeping your password safe.' },
      { h: '6. Governing law', p: 'These terms follow the laws of Bangladesh, including the Consumer Rights Protection Act, 2009 and the Digital Commerce Operation Guidelines, 2021. Any dispute will be handled by the courts of Dhaka.' },
    ],
  },
  privacy: {
    group: 'Help',
    title: 'Privacy Policy',
    intro: 'We respect your privacy. This page explains what we collect and why.',
    sections: [
      { h: 'What we collect', list: [
        'Name, phone number, email and delivery address',
        'Your orders and cart',
        'Basic website usage data to keep the site working',
      ] },
      { h: 'How we use it', list: [
        'To confirm, deliver and support your orders',
        'To send offers, only if you subscribe to our newsletter',
        'We never sell your personal information.',
      ] },
      { h: 'Who we share it with', p: 'Only our delivery partner (your name, phone and address, to deliver the parcel), or a government authority if Bangladeshi law requires it.' },
      { h: 'Your rights', p: `You can ask us to see, correct or delete your data at any time by emailing ${SUPPORT.email}.` },
      { h: 'Security', p: 'Your account and orders are stored securely with Google Firebase. Passwords are never stored in plain text.' },
    ],
  },

  // FAQ
  'faq-account': {
    group: 'FAQ',
    title: 'Account FAQ',
    sections: [
      { h: 'Do I need an account to order?', p: 'No. You can order as a guest, but with an account you can see all your orders in one place.' },
      { h: 'How do I create an account?', p: 'Open the Sign Up page from the menu at the top. You only need your name, email and a password.' },
      { h: 'I forgot my password. What should I do?', p: 'On the Log In page, type your email and click "Forgot password?". We will email you a link to set a new password.' },
      { h: 'How do I delete my account?', p: 'Email us from the address you signed up with and we will delete your account and personal data.' },
    ],
    cta: { label: 'Go to My Account', to: '/account' },
  },
  'faq-deliveries': {
    group: 'FAQ',
    title: 'Manage Deliveries',
    sections: [
      { h: 'Can I change my delivery address?', p: 'Yes, before the order is shipped. Call us with your order number and the new address.' },
      { h: 'I will not be home. What happens?', p: 'The delivery person will call you. They try up to 3 times before the parcel is returned to us.' },
      { h: 'Can someone else receive my parcel?', p: 'Yes. They just need to pay the Cash on Delivery amount.' },
      { h: 'My parcel is late.', p: 'Deliveries can be late during Eid or bad weather. If it has been more than 7 working days, please contact support.' },
    ],
    cta: { label: 'Read Delivery Details', to: '/info/delivery' },
  },
  'faq-orders': {
    group: 'FAQ',
    title: 'Orders FAQ',
    sections: [
      { h: 'How do I know my order was placed?', p: 'You will see a confirmation with your order number right after checkout, and we will call you to confirm it.' },
      { h: 'How can I track my order?', p: 'Log in and open My Account. Each order shows its status: Pending, Confirmed, Shipped, Delivered or Cancelled.' },
      { h: 'Can I cancel my order?', p: 'Yes, any time before it is shipped. Call or email us with your order number.' },
      { h: 'Can I use more than one promo code?', p: 'No, only one promo code can be used per order.' },
    ],
    cta: { label: 'View My Orders', to: '/account' },
  },
  'faq-payments': {
    group: 'FAQ',
    title: 'Payments FAQ',
    sections: [
      { h: 'Which payment methods do you accept?', p: 'At the moment only Cash on Delivery. Online payments (bKash, Nagad and cards) are coming soon.' },
      { h: 'Is there any extra charge?', p: 'No. You pay the product price plus the flat ৳120 delivery charge. VAT is already included.' },
      { h: 'How do refunds work?', p: 'Approved refunds are sent to your bKash, Nagad or bank account within 10 working days.' },
      { h: 'Do I need to pay the delivery charge if I refuse the parcel?', p: 'Not if the product is damaged or wrong. Otherwise, the delivery charge may be collected.' },
    ],
  },

  // Resources
  ebooks: {
    group: 'Resources',
    title: 'Free eBooks',
    intro: 'Free style guides from the SHOP.CO team. (Coming soon)',
    sections: [
      { list: [
        'The Eid Outfit Guide: what to wear for Eid ul-Fitr and Eid ul-Adha',
        'Pohela Boishakh Style Book: red, white and everything in between',
        'Caring for Handloom: how to wash and store jamdani and khadi',
      ] },
      { p: 'Subscribe to our newsletter below to get them in your inbox when they are ready.' },
    ],
  },
  tutorial: {
    group: 'Resources',
    title: 'Development Tutorial',
    intro: 'How this website was built, as part of a web development internship.',
    sections: [
      { h: 'Tools used', list: [
        'React and React Router for the pages',
        'Vite for building the site',
        'Firebase Authentication for login and sign up',
        'Cloud Firestore for products and orders',
        'Vercel for hosting',
      ] },
      { h: 'Main features', list: [
        'Product listing with filters and sorting',
        'Cart with promo codes, saved in the browser',
        'Cash on Delivery checkout that saves orders to Firestore',
        'Customer account with order history',
        'Admin panel to manage products and order status',
      ] },
    ],
  },
  blog: {
    group: 'Resources',
    title: 'How to – Blog',
    intro: 'Short guides to help you shop and dress better.',
    sections: [
      { h: 'How to find your size', p: 'Measure around your chest with a tape, then open "Size Guide" on the product page. Our sizes (S, M, L, XL) follow the usual Bangladeshi sizing, in inches. If you are between two sizes, choose the bigger one.' },
      { h: 'How to wash a cotton panjabi', p: 'Wash in cold water with mild detergent, turn it inside out and dry it in the shade so the colour does not fade.' },
      { h: 'How to style one shirt three ways', p: 'Wear it with jeans for a casual day, with formal trousers for the office, and open over a T-shirt for a hangout.' },
      { h: 'How to dress for the Dhaka summer', p: 'Choose cotton and linen, light colours, and loose fits that let air move.' },
    ],
  },
  youtube: {
    group: 'Resources',
    title: 'YouTube Playlist',
    intro: 'Video lookbooks and styling tips. (Coming soon)',
    sections: [
      { list: [
        'Eid Collection Lookbook',
        'Styling a Saree and a Panjabi for Boishakh',
        'Unboxing: What a SHOP.CO Parcel Looks Like',
      ] },
      { p: 'Our channel is not live yet. Follow us on social media to know when the first video is out.' },
    ],
  },
};
