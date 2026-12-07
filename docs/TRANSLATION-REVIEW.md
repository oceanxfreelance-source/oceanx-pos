# Dhivehi translation review

Generated from `packages/shared/locales/review/dv.json` — edit that file, then run
`npx tsx packages/shared/scripts/review-md.ts`.

Status: **needs_review**: 1606 · **confirmed**: 380

All other Dhivehi strings (`packages/shared/locales/dv.json`, 764 keys) are complete drafts using common Maldivian
business usage (English loanwords in Thaana for system terms such as ޕާސްވޯޑް, ސެޓިންގްސް, އިންވޮއިސް). A native
review of the whole file is still recommended before launch.

| Translation key | English | Suggested Dhivehi | Status | Notes |
| --- | --- | --- | --- | --- |
| `activity.actions.karaoke_no_show` | Karaoke booking no-show | ކަރައޮކޭ ބުކިންގ – ނާދޭ | needs_review | Uses dash '–' between noun and status; see status_labels.no_show. |
| `addons.cancel_request` | Cancel request | އެދުން ކެންސަލްކުރޭ | needs_review | Plain translation using existing app terms. |
| `addons.categories.staff` | Staff | ސްޓާފުން | needs_review | Plain translation using existing app terms. |
| `addons.descriptions.data_import` | Bring in products and customers from an Excel or CSV file, for example an export from another POS. | Excel ނުވަތަ CSV ފައިލަކުން ބާވަތްތަކާއި ކަސްޓަމަރުން ގެނޭ، މިސާލަކަށް އެހެން POS އަކުން ނެގި ފައިލެއް. | needs_review | Refunds, GST report and import add-ons. |
| `addons.descriptions.gst_report` | Output and input GST for any month or quarter, by rate, with sales and purchase lists to fill the MIRA GST return. | ކޮންމެ މަހެއް ނުވަތަ ކުއާޓަރެއްގެ އައުޓްޕުޓް އަދި އިންޕުޓް ޖީއެސްޓީ، ރޭޓާ ގުޅިގެން، MIRA ގެ ޖީއެސްޓީ ރިޓާން ފުރުމަށް ވިއްކި އަދި ގަތް ތަކެތީގެ ލިސްޓާއެކު. | needs_review | Refunds, GST report and import add-ons. |
| `addons.descriptions.payroll` | Staff list and monthly salary sheets with allowances, overtime, deductions and advances. | ސްޓާފުންގެ ލިސްޓާއި، އެލަވަންސް، އޯވަޓައިމް، ކެނޑުންތަކާއި އެޑްވާންސްއާއެކު މަހުން މަހަށް މުސާރަ ޝީޓް. | needs_review | Allowances = އެލަވަންސް, deductions = ކެނޑުންތައް, advances = އެޑްވާންސް. Check these match the owner's payslip vocabulary. |
| `addons.descriptions.refunds` | Refund a whole bill or some items, put returned items back in stock, and keep refunds out of sales and GST. | ބިލެއް ފުރިހަމައަށް ނުވަތަ ބައެއް އައިޓަމް ރީފަންޑްކޮށް، އަނބުރާ ގެނައި ތަކެތި ސްޓޮކަށް ލައި، ރީފަންޑްތައް ވިއްކުމާއި ޖީއެސްޓީއިން އުނިކުރޭ. | needs_review | Refunds, GST report and import add-ons. |
| `addons.descriptions.staff_rota` | Weekly duty rota: shifts, days off and leave for every staff member. | ހަފްތާގެ ޑިއުޓީ ރޯސްޓަރު: ކޮންމެ ސްޓާފަކުގެ ޝިފްޓު، އޯފް ދުވަސްތަކާއި ޗުއްޓީ. | needs_review | "Days off" = އޯފް ދުވަސްތައް; "leave" = ޗުއްޓީ. |
| `addons.names.credit` | Credit / Customer Due | ކްރެޑިޓް / ކަސްޓަމަރުގެ ދަރަނި | needs_review | Business terminology decision: ދަރަނި (debt) vs ކްރެޑިޓް. Spec requires 'Credit Sale / Customer Due / Outstanding Balance / Credit Payment' wording — please confirm Dhivehi equivalents before Phase 4. |
| `addons.names.data_import` | Import (Excel / CSV) | އިމްޕޯޓް (Excel / CSV) | needs_review | Refunds, GST report and import add-ons. |
| `addons.names.gst_report` | GST Report (MIRA) | ޖީއެސްޓީ ރިޕޯޓު (MIRA) | needs_review | Refunds, GST report and import add-ons. |
| `addons.names.payroll` | Payroll (Salary Sheet) | ޕޭރޯލް (މުސާރަ ޝީޓް) | needs_review | "Payroll" kept as loanword ޕޭރޯލް. |
| `addons.names.refunds` | Refunds & Returns | ފައިސާ އަނބުރާދިނުމާއި ތަކެތި އަނބުރާ ގެނައުން | needs_review | Refunds, GST report and import add-ons. |
| `addons.names.staff_rota` | Duty Rota | ޑިއުޓީ ރޯސްޓަރު | needs_review | Plain translation using existing app terms. |
| `addons.request` | Request | އެދޭ | needs_review | Verb "request" = އެދޭ (as in viber.request). |
| `addons.request_cancelled` | Request cancelled | އެދުން ކެންސަލްކުރެވިއްޖެ | needs_review | Plain translation using existing app terms. |
| `addons.request_sent` | Request sent. The platform team will switch it on. | އެދުން ފޮނުވިއްޖެ. ޕްލެޓްފޯމް ޓީމުން މި ހުޅުވައިދޭނެ. | needs_review | Platform team = ޕްލެޓްފޯމް ޓީމު (as in addons.request_hint). |
| `addons.requested_on` | Requested {{date}} | {{date}} ގައި އެދިފައި | needs_review | Plain translation using existing app terms. |
| `app_update.action` | Update | އަޕްޑޭޓް ކުރައްވާ | needs_review | Phone apps: update bar. |
| `app_update.title` | A new version of the app is ready. | އެޕްގެ އާ ވަރޝަނެއް ތައްޔާރުވެއްޖެ. | needs_review | Phone apps: update bar. |
| `app.install` | Install app | އެޕް އިންސްޓޯލް ކުރައްވާ | needs_review | New: install the app on a tablet. |
| `app.install_ios` | In Safari, tap the Share button, then “Add to Home Screen”. | ސަފާރީގައި ޝެއާ ބަޓަން ފިތާލުމަށްފަހު "Add to Home Screen" އަށް ފިއްތަވާ. | needs_review | New: install the app on a tablet. |
| `app.tagline` | Restaurant, Café & Shop Management | ރެސްޓޯރަންޓް، ކެފޭ އަދި ފިހާރަ ހިންގުން | needs_review | New/updated: shops on the platform. |
| `auth.aside_body` | Sales, stock, staff and reports for restaurants, cafés and shops — in your language, on any device. | ރެސްޓޯރަންޓް، ކެފޭ އަދި ފިހާރަތަކަށް ވިއްކުމާއި، ސްޓޮކާއި، ސްޓާފާއި ރިޕޯޓްތައް — ތިބާގެ ބަހުން، ކޮންމެ ޑިވައިސްއެއްގައި. | needs_review | New/updated: shops on the platform. |
| `auth.aside_title` | Run your restaurant, café or shop with confidence. | ރެސްޓޯރަންޓް، ކެފޭ ނުވަތަ ފިހާރަ ޔަގީންކަމާއެކު ހިންގާ. | needs_review | New/updated: shops on the platform. |
| `auth.register_subtitle` | Set up your restaurant, café or shop in a few minutes. | ރެސްޓޯރަންޓް، ކެފޭ ނުވަތަ ފިހާރަ މިނިޓު ކިހާވަރަކުން ތައްޔާރުކުރައްވާ. | needs_review | New/updated: shops on the platform. |
| `billing.amount` | Amount | އަދަދު | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.amount_to_pay` | Amount to pay | ދައްކަންޖެހޭ އަދަދު | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.ask_owner` | Please ask the business owner or a manager to pay for the plan. | ޕްލޭނަށް ފައިސާ ދެއްކުމަށް ވިޔަފާރީގެ ވެރިފަރާތަށް ނުވަތަ މެނޭޖަރަކަށް އެދިވަޑައިގަންނަވާ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.bank_details` | Pay by bank transfer to | ބޭންކް ޓްރާންސްފަރ ކުރާނީ މި އެކައުންޓަށް | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.bank_details_missing` | Bank details will be shared by the OceanX team. Please contact them. | ބޭންކް މަޢުލޫމާތު OceanX ޓީމުން ދެއްވާނެ. އެ ޓީމާ ގުޅުއްވާ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.banner_paid_one` | Your {{plan}} plan ends in {{count}} day. | ތިޔަ {{plan}} ޕްލޭން ނިމެން {{count}} ދުވަސް ބާކީ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.banner_paid_other` | Your {{plan}} plan ends in {{count}} days. | ތިޔަ {{plan}} ޕްލޭން ނިމެން {{count}} ދުވަސް ބާކީ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.banner_payday` | Salary day {{date}}: pay {{price}} then to keep using the app. | {{date}} މުސާރަ ލިބޭ ދުވަސް: އެދުވަހު {{price}} ދައްކަވާ. | needs_review | Gravity Budget: pay on salary day offer (new). |
| `billing.banner_payday_today` | Your salary day is here! Pay {{price}} to keep using the app. | މުސާރަ ލިބޭ ދުވަސް އައީ! އެޕް ބޭނުންކުރުން ކުރިއަށް ގެންދަން {{price}} ދައްކަވާ. | needs_review | Gravity Budget: pay on salary day offer (new). |
| `billing.banner_pending` | Your payment slip is being reviewed by the OceanX team. | ތިޔަ ފައިސާ ދެއްކި ސްލިޕް OceanX ޓީމުން ޗެކްކުރަމުން. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.banner_trial_one` | Your free trial ends in {{count}} day. | ތިޔަ ހިލޭ ޓްރަޔަލް ނިމެން {{count}} ދުވަސް ބާކީ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.banner_trial_other` | Your free trial ends in {{count}} days. | ތިޔަ ހިލޭ ޓްރަޔަލް ނިމެން {{count}} ދުވަސް ބާކީ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.banner_trial_time` | Your free trial ends in {{time}}. | ހިލޭ ޓްރަޔަލް ނިމޭނީ {{time}} ފަހުން. | needs_review | New: Gravity one plan and trial. |
| `billing.blocked_body` | Your {{plan}} period ended on {{date}}. Pay for a plan below to keep using OceanX — your data is safe. | ތިޔަ {{plan}} މުއްދަތު {{date}} ގައި ނިމިއްޖެ. OceanX ކުރިއަށް ބޭނުންކުރުމަށް ތިރީގައިވާ ޕްލޭނެއްގެ ފައިސާ ދައްކަވާ — ތިޔަ ޑޭޓާ ރައްކާތެރިކަމާއެކު ހުންނާނެ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.choose_plan` | Choose a plan | ޕްލޭނެއް ހޮވާ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.current_plan` | Current plan | މިހާރުގެ ޕްލޭން | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.ended_on` | Ended on {{date}} | {{date}} ގައި ނިމުނު | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.ends_at_time` | Ends {{date}} ({{time}} left) | {{date}} ގައި ނިމޭނެ ({{time}} ބާކީ) | needs_review | New: Gravity one plan and trial. |
| `billing.ends_on_one` | Ends on {{date}} ({{count}} day left) | {{date}} ގައި ނިމޭނެ ({{count}} ދުވަސް ބާކީ) | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.ends_on_other` | Ends on {{date}} ({{count}} days left) | {{date}} ގައި ނިމޭނެ ({{count}} ދުވަސް ބާކީ) | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.file_too_big` | The file is larger than 5 MB. | ފައިލް 5 MB އަށް ވުރެ ބޮޑު. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.history` | Payments | ފައިސާ ދެއްކުންތައް | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.hours_n_one` | {{count}} h | {{count}} ގަޑިއިރު | needs_review | New: Gravity one plan and trial. |
| `billing.hours_n_other` | {{count}} h | {{count}} ގަޑިއިރު | needs_review | New: Gravity one plan and trial. |
| `billing.minutes_n_one` | {{count}} min | {{count}} މިނެޓް | needs_review | New: Gravity one plan and trial. |
| `billing.minutes_n_other` | {{count}} min | {{count}} މިނެޓް | needs_review | New: Gravity one plan and trial. |
| `billing.month` | month | މަސް | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.months_one` | {{count}} month | {{count}} މަސް | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.months_other` | {{count}} months | {{count}} މަސް | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.no_payments` | No payments yet. | އަދި އެއްވެސް ފައިސާއެއް ދައްކާފައެއް ނުވޭ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.no_plans` | No plans are available right now. Please contact the OceanX team. | މިވަގުތު އެއްވެސް ޕްލޭނެއް ނެތް. OceanX ޓީމާ ގުޅުއްވާ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.pay_hint` | Pay by bank transfer and upload the slip. Our team checks it and activates your plan. | ބޭންކް ޓްރާންސްފަރ އިން ފައިސާ ދައްކަވާފައި ސްލިޕް އަޕްލޯޑް ކުރައްވާ. އަހަރެމެންގެ ޓީމުން އެ ޗެކްކޮށް ތިޔަ ޕްލޭން އެކްޓިވް ކޮށްދޭނެ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.pay_needs_internet` | Connect to the internet to see the payment details and upload your slip. | ފައިސާ ދައްކާނެ ތަފްޞީލު ބެލުމަށާއި ސްލިޕް އަޕްލޯޑް ކުރުމަށް އިންޓަނެޓާ ގުޅުއްވާ. | needs_review | Payment screen offline. |
| `billing.pay_now` | Pay now | މިހާރު ފައިސާ ދައްކަވާ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.pay_title` | Pay for your plan | ޕްލޭނަށް ފައިސާ ދައްކަވާ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.payday_body` | Waiting for your salary? Keep using the app now and pay {{price}} on salary day, {{date}}. | މުސާރައަށް މަޑުކުރަނީތަ؟ މިހާރު ބޭނުންކުރައްވައިގެން މުސާރަ ލިބޭ ދުވަހު، {{date}} ގައި {{price}} ދައްކަވާ. | needs_review | Gravity Budget: pay on salary day offer (new). |
| `billing.payday_button` | Pay on {{date}} | {{date}} ގައި ދައްކާނަން | needs_review | Gravity Budget: pay on salary day offer (new). |
| `billing.payday_chosen_body` | When your salary comes, pay here to keep using the app. | މުސާރަ ލިބުމުން، އެޕް ބޭނުންކުރުން ކުރިއަށް ގެންދަން މިތަނުން ފައިސާ ދައްކަވާ. | needs_review | Gravity Budget: pay on salary day offer (new). |
| `billing.payday_chosen_title` | Salary day: {{date}} | މުސާރަ ލިބޭ ދުވަސް: {{date}} | needs_review | Gravity Budget: pay on salary day offer (new). |
| `billing.payday_done` | Done! Pay on {{date}}, when your salary comes. | ހަމަޖެހިއްޖެ! މުސާރަ ލިބުމުން {{date}} ގައި ދައްކަވާ. | needs_review | Gravity Budget: pay on salary day offer (new). |
| `billing.payday_once` | You can choose this once. The app keeps working until 2 days after your salary day. | މިއީ އެއްފަހަރު ޚިޔާރުކުރެވޭ ކަމެއް. މުސާރަ ލިބޭ ދުވަހުގެ 2 ދުވަސް ފަހުން ހަމައަށް އެޕް ބޭނުންކުރެވޭނެ. | needs_review | Gravity Budget: pay on salary day offer (new). |
| `billing.payday_title` | Pay on salary day | މުސާރަ ލިބޭ ދުވަހު ފައިސާ ދައްކާ | needs_review | Gravity Budget: pay on salary day offer (new). |
| `billing.period` | How many months | ކިތައް މަހަށް | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.plan` | Plan | ޕްލޭން | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.receipt` | Receipt | ރަސީދު | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.reference` | Transfer reference (optional) | ޓްރާންސްފަރ ރެފަރެންސް (ބޭނުންނަމަ) | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.reference_hint` | The reference or transaction number from your bank app. | ތިޔަ ބޭންކް އެޕުން ލިބޭ ރެފަރެންސް ނުވަތަ ޓްރާންޒެކްޝަން ނަންބަރު. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.rejected_retry` | Please check and upload the slip again. | ޗެކްކޮށްލައްވާފައި ސްލިޕް އަލުން އަޕްލޯޑް ކުރައްވާ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.rejected_title` | Your last payment was not accepted | ފަހުން ދެއްކި ފައިސާ ޤަބޫލެއް ނުކުރެވުނު | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.send_slip` | Send slip for review | ސްލިޕް ޗެކްކުރުމަށް ފޮނުވާ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.slip_sent` | Slip sent. Our team will check it shortly. | ސްލިޕް ފޮނުވައިފި. އަހަރެމެންގެ ޓީމުން އަވަހަށް އެ ޗެކްކުރާނެ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.status` | Status | ސްޓޭޓަސް | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.status_approved` | Approved | ޤަބޫލުކުރެވިއްޖެ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.status_pending` | Under review | ޗެކްކުރަމުން | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.status_rejected` | Rejected | ރުއްދުކުރެވިއްޖެ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.sub_active` | Active | އެކްޓިވް | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.sub_cancelled` | Cancelled | ކެންސަލް ކުރެވިއްޖެ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.sub_expired` | Ended | ނިމިއްޖެ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.sub_past_due` | Payment due | ފައިސާ ދައްކަންޖެހޭ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.sub_trialing` | Free trial | ހިލޭ ޓްރަޔަލް | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.subtitle` | Your OceanX plan, payments and receipts. | ތިޔަ OceanX ޕްލޭން، ފައިސާ ދެއްކުންތަކާއި ރަސީދުތައް. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.title` | Billing | ބިލިންގ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.trial_over_title` | Your free trial has ended | ތިޔަ ހިލޭ ޓްރަޔަލް ނިމިއްޖެ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.try_again` | Try again | އަލުން މަސައްކަތް ކުރައްވާ | needs_review | Payment screen offline. |
| `billing.under_review` | Payment under review | ފައިސާ ދެއްކުން ޗެކްކުރަމުން | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.under_review_body` | We received your slip on {{date}}. Your plan is activated as soon as our team confirms the payment. | ތިޔަ ސްލިޕް {{date}} ގައި ލިބިއްޖެ. ފައިސާ ލިބުނުކަން އަހަރެމެންގެ ޓީމުން ކަށަވަރުކުރުމާއެކު ތިޔަ ޕްލޭން އެކްޓިވް ކުރެވޭނެ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.upload_slip` | Upload the transfer slip | ޓްރާންސްފަރ ސްލިޕް އަޕްލޯޑް ކުރައްވާ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.upload_slip_hint` | Photo or PDF of the slip (JPG, PNG or PDF, up to 5 MB). | ސްލިޕްގެ ފޮޓޯ ނުވަތަ PDF (JPG، PNG ނުވަތަ PDF، 5 MB އަށް ވުރެ ބޮޑު ނުވާ). | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `billing.view_slip` | View slip | ސްލިޕް ބައްލަވާ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `branding.choose_photo` | Choose a photo or scan | ފޮޓޯއެއް ނުވަތަ ސްކޭނެއް ޚިޔާރުކުރައްވާ | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `branding.clear` | Clear | ފޮހެލާ | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `branding.company_stamp` | Company stamp | ކުންފުނީގެ ތައްގަނޑު | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `branding.company_stamp_hint` | Printed on quotations, invoices, statements, payment receipts and salary sheets. | ކޯޓޭޝަން، އިންވޮއިސް، ސްޓޭޓްމަންޓް، ފައިސާ ލިބުނު ރަސީދު އަދި މުސާރަ ޝީޓުގައި ޕްރިންޓްވާނެއެވެ. | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `branding.draw` | Draw | ކުރަހާ | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `branding.make_stamp` | Create stamp from business name | ވިޔަފާރީގެ ނަމުން ތައްގަނޑެއް ހަދާ | needs_review | New: auto-made company stamp. ތައްގަނޑު = stamp. |
| `branding.make_stamp_hint` | No stamp image? Create a round stamp with your business name. It is printed on quotations and invoices, and you can replace it with your own any time. | ތައްގަނޑުގެ ފޮޓޯއެއް ނެތްތޯ؟ ވިޔަފާރީގެ ނަން ލިޔެފައިވާ ވަށް ތައްގަނޑެއް ހަދާލައްވާ. އެ ތައްގަނޑު ކޯޓޭޝަނާއި އިންވޮއިސްތަކުގައި ޖެހޭނެ، އަދި ކޮންމެ ވަގުތެއްގައި ވެސް އަމިއްލަ ތައްގަނޑަކުން ބަދަލުކުރެވޭނެ. | needs_review | New: auto-made company stamp. ތައްގަނޑު = stamp. |
| `branding.my_signature` | My signature | އަޅުގަނޑުގެ ސޮއި | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `branding.my_signature_hint` | Printed on quotations, invoices, statements, payment receipts and salary sheets you prepare. | ތިޔަބޭފުޅާ ތައްޔާރުކުރައްވާ ކޯޓޭޝަން، އިންވޮއިސް، ސްޓޭޓްމަންޓް، ފައިސާ ލިބުނު ރަސީދު އަދި މުސާރަ ޝީޓުގައި ޕްރިންޓްވާނެއެވެ. | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `branding.pad_hint` | Sign inside the box with your mouse, pen or finger. | މައުސް، ގަލަން ނުވަތަ އިނގިލިން ބޮކްސް ތެރޭގައި ސޮއި ކުރައްވާ. | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `branding.pad_label` | Signature pad | ސޮއި ކުރާ ތަން | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `branding.photo_hint` | Use dark ink on white paper. The white paper is removed automatically. | ހުދު ކަރުދާހުގައި ކަޅު ތެލިން ހަދާފައިވާ ފޮޓޯއެއް ބޭނުންކުރައްވާ. ހުދު ކަރުދާސް އަމިއްލައަށް ނައްތާލެވޭނެއެވެ. | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `branding.remove` | Remove | ނައްތާލާ | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `branding.replace_photo` | Replace with a new photo | އައު ފޮޓޯއަކާ ބަދަލުކުރޭ | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `branding.save_signature` | Save signature | ސޮއި ރައްކާކުރޭ | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `branding.show_signature` | Show signatures on documents | ލިޔެކިޔުންތަކުގައި ސޮއި ދައްކާ | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `branding.show_signature_hint` | The signature of the person who prepared the document. | ލިޔުން ތައްޔާރުކުރި މީހާގެ ސޮއި. | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `branding.show_stamp` | Show the company stamp on documents | ލިޔެކިޔުންތަކުގައި ކުންފުނީގެ ތައްގަނޑު ޖަހާ | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `branding.show_stamp_hint` | Turn off to print documents without the stamp. | ތައްގަނޑު ނުޖަހާ ލިޔެކިޔުން ޕްރިންޓްކުރުމަށް ނިއްވާލައްވާ. | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `branding.stamp_look.blue` | Blue ink | ނޫ ތަންޑު | needs_review | New: stamp ink look (blue / red). |
| `branding.stamp_look.original` | Original colours | އަސްލު ކުލަ | needs_review | New: stamp ink look (blue / red). |
| `branding.stamp_look.red` | Red ink | ރަތް ތަންޑު | needs_review | New: stamp ink look (blue / red). |
| `branding.stamp_pick_look` | Choose how your stamp looks | ސްޓޭމްޕް ފެންނަންވީ ގޮތް ޚިޔާރުކުރައްވާ | needs_review | New: stamp ink look (blue / red). |
| `branding.upload` | Upload photo | ފޮޓޯ އަޕްލޯޑްކުރޭ | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `budget.emergency.aim` | How much to keep | ރައްކާކުރާނެ މިންވަރު | needs_review | Emergency fund (new). Please check. |
| `budget.emergency.covers` | Enough for about {{months}} months of your usual spending. | ތިބާގެ އާންމު ޚަރަދަށް ގާތްގަނޑަކަށް {{months}} މަހަށް ފުދޭ. | needs_review | Emergency fund (new). Please check. |
| `budget.emergency.full` | Your emergency fund is full. Well done! | ކުއްލި ޙާލަތުގެ ފަންޑު ފުރިހަމަވެއްޖެ. ވަރަށް ރަނގަޅު! | needs_review | Emergency fund (new). Please check. |
| `budget.emergency.invite_body` | Money kept aside for sudden needs, like illness, losing work or a broken phone. It gets you through a hard month without a loan. | ބަލިވުން، ވަޒީފާ ގެއްލުން ނުވަތަ ފޯނު ހަލާކުވުން ފަދަ ކުއްލި ބޭނުންތަކަށް އެއްފަރާތްކޮށް ބަހައްޓާ ފައިސާ. ލޯނެއް ނުނަގައި ދަތި މަހެއް ފަހަނައަޅައި ދެވޭނެ. | needs_review | Emergency fund (new). Please check. |
| `budget.emergency.invite_title` | Start an emergency fund | ކުއްލި ޙާލަތުގެ ފަންޑެއް ފައްޓަވާ | needs_review | Emergency fund (new). Please check. |
| `budget.emergency.n_months` | {{n}} months | {{n}} މަސް | needs_review | Emergency fund (new). Please check. |
| `budget.emergency.name` | Emergency fund | ކުއްލި ޙާލަތުގެ ފަންޑު | needs_review | Emergency fund (new). Please check. |
| `budget.emergency.no_spend_yet` | Keep adding your spending and the app will suggest how much to keep. | ޚަރަދުތައް ނޯޓުކުރަމުން ގެންދަވާއިރު، ރައްކާކުރަން ރަނގަޅު މިންވަރު އެޕުން ދައްކާނެ. | needs_review | Emergency fund (new). Please check. |
| `budget.emergency.one_month` | 1 month | 1 މަސް | needs_review | Emergency fund (new). Please check. |
| `budget.emergency.start` | Start emergency fund | ކުއްލި ޙާލަތުގެ ފަންޑު ފައްޓަވާ | needs_review | Emergency fund (new). Please check. |
| `budget.emergency.suggest` | A good aim is {{months}} months of your spending: {{amount}}. | ރަނގަޅު ލަނޑުދަނޑިއަކީ ތިބާގެ {{months}} މަހުގެ ޚަރަދު: {{amount}}. | needs_review | Emergency fund (new). Please check. |
| `budget.emergency.use` | Use emergency fund | ކުއްލި ޙާލަތުގެ ފަންޑުން ބޭނުންކުރައްވާ | needs_review | Emergency fund (new). Please check. |
| `budget.emergency.use_hint` | Take money out only for a real emergency, and put it back when you can. | ފައިސާ ނަގާނީ ހަގީގީ ކުއްލި ޙާލަތެއްގައި އެކަނި. ފަހުން ފައިސާ އަނބުރާ ލައްވާ. | needs_review | Emergency fund (new). Please check. |
| `budget.emergency.use_short` | Use | ބޭނުންކުރައްވާ | needs_review | Emergency fund (new). Please check. |
| `budget.emergency.usual_month` | You usually spend {{amount}} a month. | އާންމުކޮށް މަހަކު ޚަރަދުކުރައްވަނީ {{amount}}. | needs_review | Emergency fund (new). Please check. |
| `budget.name` | Gravity Budget | Gravity Budget | needs_review | Gravity Budget (new product). Machine-suggested; please check. |
| `budget.nav_goals` | Savings | ސޭވިންގްސް | needs_review | Gravity Budget: the Goals tab is now called Savings. |
| `budget.notify.bill_soon_one` | {{name}} ({{amount}}) is due tomorrow. | {{name}} ({{amount}}) ދައްކަންޖެހެނީ މާދަމާ. | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.notify.bill_soon_other` | {{name}} ({{amount}}) is due in {{count}} days. | {{name}} ({{amount}}) ދައްކަންޖެހެނީ {{count}} ދުވަހުން. | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.notify.bill_soon_title` | Bill due soon | ބިލު ދައްކަންޖެހޭ ދުވަސް ކައިރި | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.notify.bill_today` | {{name}} ({{amount}}) is due today. Tap Pay in the app when it is paid. | {{name}} ({{amount}}) ދައްކަންޖެހެނީ މިއަދު. ދެއްކުމުން އެޕުގައި "ދައްކަވާ" އަށް ފިއްތަވާ. | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.notify.bill_today_title` | Bill due today | މިއަދު ދައްކަންޖެހޭ ބިލު | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.notify.email_footer` | You get this email because phone notifications are not set up. Turn reminders on or off in Gravity Budget: My budget → Reminders. | ފޯނަށް ނޮޓިފިކޭޝަން ހުޅުވާފައި ނުވާތީ މި އީމެއިލް ލިބެނީ. Gravity Budget ގެ މަގޭ ބަޖެޓް ← ހަނދާންކޮށްދިނުން އިން ބަދަލުކުރެވޭނެ. | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.notify.limit_near` | You have used {{percent}}% of {{name}}. {{amount}} left this month. | {{name}} ގެ {{percent}}% ޚަރަދުވެއްޖެ. މި މަހަށް ބާކީ {{amount}}. | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.notify.limit_near_title` | Close to your limit | ލިމިޓާ ކައިރިވެއްޖެ | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.notify.limit_over` | {{name}} is {{amount}} over its monthly limit. | {{name}} އުޅެނީ މަހުގެ ލިމިޓަށްވުރެ {{amount}} މަތީގައި. | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.notify.limit_over_title` | Over your limit | ލިމިޓް ފަހަނައަޅައިފި | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.notify.plan_one` | Your Gravity Budget plan ends in {{count}} day. Pay to keep using it. | Gravity Budget ޕްލޭން ނިމެނީ {{count}} ދުވަހުން. ކުރިއަށް ބޭނުންކުރުމަށް ފައިސާ ދައްކަވާ. | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.notify.plan_other` | Your Gravity Budget plan ends in {{count}} days. Pay to keep using it. | Gravity Budget ޕްލޭން ނިމެނީ {{count}} ދުވަހުން. ކުރިއަށް ބޭނުންކުރުމަށް ފައިސާ ދައްކަވާ. | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.notify.plan_title` | Your plan is ending | ތިބާގެ ޕްލޭން ނިމެން ކައިރި | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.notify.salary` | Add your salary in Gravity Budget to plan your month. | މަސް ރޭވުމަށް Gravity Budget ގައި މުސާރަ ލިޔުއްވާ. | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.notify.salary_loans` | Add your salary: {{amount}} will go to your loans automatically. | މުސާރަ ލިޔުއްވާ: {{amount}} އަމިއްލައަށް ލޯނަށް ކެނޑޭނެ. | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.notify.salary_loans_title` | Salary day! 💼 | މުސާރަ ލިބޭ ދުވަސް! 💼 | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.notify.salary_title` | Salary day! 💼 | މުސާރަ ލިބޭ ދުވަސް! 💼 | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.notify.test` | This is how your Gravity Budget reminders will look. | Gravity Budget ގެ ހަނދާންކޮށްދިނުން ފެންނާނީ މިގޮތަށް. | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.notify.test_title` | Notifications are on ✓ | ނޮޓިފިކޭޝަން ހުޅުވިއްޖެ ✓ | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.notify.weekly` | This week you spent {{spent}}. {{left}} left this month. | މި ހަފުތާގައި {{spent}} ޚަރަދުވެއްޖެ. މި މަހަށް ބާކީ {{left}}. | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.notify.weekly_title` | Your week | ތިބާގެ ހަފުތާ | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.offline.dropped` | A record of {{amount}} could not be saved. Please add it again. | {{amount}} ގެ ރެކޯޑެއް ރައްކާ ނުކުރެވުނު. އަލުން އިތުރުކުރައްވާ. | needs_review | Gravity Budget offline. |
| `budget.offline.note` | You're offline. You can still add spending and income. | އިންޓަނެޓް ނެތް. އެހެންނަމަވެސް ޚަރަދާއި އާމްދަނީ އިތުރުކުރެވޭނެ. | needs_review | Gravity Budget offline. |
| `budget.offline.pending_label` | Waiting to send | ފޮނުވަން ބާކީ | needs_review | Gravity Budget offline. |
| `budget.offline.saved` | Saved on your phone. It will be sent when you are online. | ފޯނުގައި ރައްކާކުރެވިއްޖެ. އިންޓަނެޓް ލިބުމުން ފޮނުވޭނެ. | needs_review | Gravity Budget offline. |
| `budget.offline.synced_one` | 1 record sent. | 1 ރެކޯޑު ފޮނުވިއްޖެ. | needs_review | Gravity Budget offline. |
| `budget.offline.synced_other` | {{count}} records sent. | {{count}} ރެކޯޑު ފޮނުވިއްޖެ. | needs_review | Gravity Budget offline. |
| `budget.offline.waiting_one` | 1 record waiting to be sent. | 1 ރެކޯޑު ފޮނުވަން ބާކީ. | needs_review | Gravity Budget offline. |
| `budget.offline.waiting_other` | {{count}} records waiting to be sent. | {{count}} ރެކޯޑު ފޮނުވަން ބާކީ. | needs_review | Gravity Budget offline. |
| `budget.payday_admin_date` | Salary day {{date}} | މުސާރަ ދުވަސް {{date}} | needs_review | Gravity Budget: pay on salary day offer (new). |
| `budget.payday_admin_hint` | While this is on, any Gravity Budget customer can choose (once) to keep using the app now and pay on salary day, the 30th. Turn it off when the offer ends. | މިއީ ހުޅުވާލެވިފައި އޮތްއިރު ކޮންމެ Gravity Budget ކަސްޓަމަރަކަށް (އެއްފަހަރު) މިހާރު އެޕް ބޭނުންކޮށް މުސާރަ ލިބޭ ދުވަހު، 30 ވަނަ ދުވަހު ފައިސާ ދެއްކުން ޚިޔާރުކުރެވޭނެ. އޮފަރ ނިމުމުން ބަންދުކުރައްވާ. | needs_review | Gravity Budget: pay on salary day offer (new). |
| `budget.payday_admin_list_one` | {{count}} customer chose it | {{count}} ކަސްޓަމަރަކު ޚިޔާރުކޮށްފި | needs_review | Gravity Budget: pay on salary day offer (new). |
| `budget.payday_admin_list_other` | {{count}} customers chose it | {{count}} ކަސްޓަމަރުން ޚިޔާރުކޮށްފި | needs_review | Gravity Budget: pay on salary day offer (new). |
| `budget.payday_admin_none` | Nobody has chosen it yet. | އަދި އެއްވެސް މީހަކު ޚިޔާރުކޮށްފައެއް ނުވޭ. | needs_review | Gravity Budget: pay on salary day offer (new). |
| `budget.payday_admin_off` | Off: not offered. Customers who already chose it keep their date. | ބަންދު: ނުދައްކާ. ކުރިން ޚިޔާރުކުރި މީހުންގެ ތާރީޚު ބާކީ ހުންނާނެ. | needs_review | Gravity Budget: pay on salary day offer (new). |
| `budget.payday_admin_on` | On: customers see it on the payment screen. | ހުޅުވާލެވިފައި: ފައިސާ ދައްކާ ސްކްރީނުގައި ފެންނާނެ. | needs_review | Gravity Budget: pay on salary day offer (new). |
| `budget.payday_admin_paid` | Paid | ދައްކާފައި | needs_review | Gravity Budget: pay on salary day offer (new). |
| `budget.payday_admin_slip` | Slip waiting | ސްލިޕް މަޑުކުރަނީ | needs_review | Gravity Budget: pay on salary day offer (new). |
| `budget.payday_admin_switch` | Offer pay on salary day | މުސާރަ ލިބޭ ދުވަހު ދެއްކުމުގެ އޮފަރ | needs_review | Gravity Budget: pay on salary day offer (new). |
| `budget.payday_admin_title` | Pay on salary day | މުސާރަ ލިބޭ ދުވަހު ފައިސާ ދެއްކުން | needs_review | Gravity Budget: pay on salary day offer (new). |
| `budget.payday_admin_unpaid` | Not paid yet | އަދި ނުދައްކާ | needs_review | Gravity Budget: pay on salary day offer (new). |
| `budget.reminders.bills` | Bills due | ދައްކަންޖެހޭ ބިލްތައް | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.bills_hint` | 2 days before and on the day | 2 ދުވަސް ކުރިން އަދި އެދުވަހު | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.blocked` | Notifications are blocked for Gravity Budget. Allow them in your phone or browser settings, then try again. | Gravity Budget އަށް ނޮޓިފިކޭޝަން ބްލޮކްކޮށްފައި. ފޯނުގެ ނުވަތަ ބްރައުޒަރުގެ ސެޓިންގްސްއިން ހުއްދަ ދެއްވާ. | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.email` | Email when no phone is set up | ފޯނެއް ސެޓްކޮށްފައި ނެތްނަމަ އީމެއިލް | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.email_hint` | Bills, salary day, weekly summary and plan, by email instead | ބިލްތަކާއި، މުސާރަ ދުވަހާއި، ހަފުތާގެ ޚުލާސާއާއި ޕްލޭން، އީމެއިލުން | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.hint` | Get bills, salary day and your weekly summary on your phone. | ބިލްތަކާއި މުސާރަ ލިބޭ ދުވަހާއި ހަފުތާގެ ޚުލާސާ ފޯނަށް ލިބޭނެ. | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.ios_hint` | On iPhone, first add Gravity Budget to your Home Screen (Share → Add to Home Screen), open it from there, then turn notifications on. | އައިފޯނުގައި، ފުރަތަމަ Gravity Budget ހޯމް ސްކްރީނަށް އިތުރުކުރައްވާ (Share ← Add to Home Screen)، އެތަނުން ހުޅުވައިގެން ނޮޓިފިކޭޝަން ހުޅުއްވާ. | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.limits` | Spending limits | ޚަރަދުގެ ލިމިޓް | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.limits_hint` | At 80% and when a limit is passed | 80% ގައި އަދި ލިމިޓް ފަހަނައަޅާއިރު | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.not_supported` | This browser cannot show notifications. Use the Android app, or Chrome or Safari from your Home Screen. Reminders still come by email. | މި ބްރައުޒަރުން ނޮޓިފިކޭޝަން ނުދައްކާ. Android އެޕް، ނުވަތަ ހޯމް ސްކްރީންގައިވާ Chrome ނުވަތަ Safari ބޭނުންކުރައްވާ. ހަނދާންކޮށްދިނުން އީމެއިލުން ލިބޭނެ. | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.on_this_phone` | Notifications are on for this phone | މި ފޯނަށް ނޮޓިފިކޭޝަން ހުޅުވިފައި | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.phones_one` | {{count}} phone gets your reminders | {{count}} ފޯނަކަށް ހަނދާންކޮށްދިނުން ލިބޭ | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.phones_other` | {{count}} phones get your reminders | {{count}} ފޯނަކަށް ހަނދާންކޮށްދިނުން ލިބޭ | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.plan` | Plan ending | ޕްލޭން ނިމެން ކައިރިވުން | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.plan_hint` | 3 days before your plan ends | ޕްލޭން ނިމުމުގެ 3 ދުވަސް ކުރިން | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.salary` | Salary day | މުސާރަ ލިބޭ ދުވަސް | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.salary_day` | My salary comes on day | މުސާރަ ލިބެނީ މަހުގެ މި ދުވަހު | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.salary_day_none` | Choose a day | ދުވަހެއް ހޮވާ | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.salary_hint` | A reminder to add your salary (and your loan cut) | މުސާރަ (އަދި ލޯނަށް ކެނޑޭ އަދަދު) ލިޔުއްވުމަށް ހަނދާންކޮށްދިނުން | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.saved` | Reminders saved | ހަނދާންކޮށްދިނުން ރައްކާކުރެވިއްޖެ | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.test` | Send a test | ޓެސްޓެއް ފޮނުވާ | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.test_sent` | Test sent. It can take a minute to arrive. | ޓެސްޓް ފޮނުވައިފި. ލިބެން އެއް މިނެޓު ވެދާނެ. | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.title` | Reminders | ހަނދާންކޮށްދިނުން | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.turn_on` | Turn on phone notifications | ފޯނަށް ނޮޓިފިކޭޝަން ހުޅުވާ | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.turned_on` | Phone notifications are on | ފޯނަށް ނޮޓިފިކޭޝަން ހުޅުވިއްޖެ | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.weekly` | Weekly summary | ހަފުތާގެ ޚުލާސާ | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.reminders.weekly_hint` | Every Sunday morning | ކޮންމެ އާދިއްތަ ދުވަހެއްގެ ހެނދުނު | needs_review | Gravity Budget reminders (phone notifications); please check. |
| `budget.salary_loans.active` | Cut from salary | މުސާރައިން ކަނޑާ | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.active_hint` | Turn off to pause this loan for now. | މި ލޯނު މިހާރަށް ހުއްޓާލަން ނިއްވާލައްވާ. | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.add` | Add loan | ލޯނެއް އިތުރުކުރޭ | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.cut_hint` | Written as spending under Loans, once this month. | ލޯނުގެ ޚަރަދެއްގެ ގޮތުގައި ލިޔެވޭނެ، މި މަހު އެއް ފަހަރު. | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.cut_label` | Cut loan repayments from this: {{amount}} | މީގެ ތެރެއިން ލޯނަށް ކަނޑާ: {{amount}} | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.cut_toast_one` | Saved. {{amount}} cut for your loan. | ރައްކާކުރެވިއްޖެ. ލޯނަށް {{amount}} ކެނޑިއްޖެ. | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.cut_toast_other` | Saved. {{amount}} cut for {{count}} loans. | ރައްކާކުރެވިއްޖެ. {{count}} ލޯނަށް {{amount}} ކެނޑިއްޖެ. | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.delete` | Remove this loan? | މި ލޯނު ފޮހެލަންތަ؟ | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.delete_body` | Repayments already written stay in your spending. | ލިޔެވިފައިވާ ދެއްކުންތައް ޚަރަދުގައި ބާކީ ހުންނާނެ. | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.each_salary` | Cut from each salary: {{amount}} | ކޮންމެ މުސާރައަކުން ކެނޑޭނީ: {{amount}} | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.edit` | Edit loan | ލޯނު ބަދަލުކުރޭ | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.hint` | Write what you still owe and the monthly repayment. When you add your salary, the repayment is cut automatically. | ލޯނުގެ ބާކީއާއި މަހަކު ދައްކާ އަދަދު ލިޔުއްވާ. މުސާރަ ލިޔުއްވާއިރު، އެ އަދަދު އަމިއްލައަށް ކެނޑޭނެ. | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.home_done` | This month cut ✓ | މި މަހުގެ ކެނޑިއްޖެ ✓ | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.home_left_one` | {{amount}} · {{count}} month left | {{amount}} · {{count}} މަސް ބާކީ | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.home_left_other` | {{amount}} · {{count}} months left | {{amount}} · {{count}} މަސް ބާކީ | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.home_next` | Next salary: {{amount}} | ދެން މުސާރައިން: {{amount}} | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.home_title` | Loans still owed | ލޯނުން ދައްކަން ބާކީ | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.monthly` | Monthly repayment | މަހަކު ދައްކާ އަދަދު | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.monthly_hint` | Cut from your salary each month. | ކޮންމެ މަހަކު މުސާރައިން ކެނޑޭނެ. | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.monthly_line_one` | {{amount}} a month · {{count}} month left | މަހަކު {{amount}} · {{count}} މަސް ބާކީ | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.monthly_line_other` | {{amount}} a month · {{count}} months left | މަހަކު {{amount}} · {{count}} މަސް ބާކީ | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.name` | Loan | ލޯނު | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.name_hint` | e.g. BML loan, car loan, credit card | މިސާލަކަށް: ބީއެމްއެލް ލޯނު، ކާރު ލޯނު، ކްރެޑިޓް ކާޑު | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.none` | No loans yet. | އަދި ލޯނެއް ނެތް. | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.off_toast` | Loan repayment from salary is off | މުސާރައިން ލޯނު ދެއްކުން ނިއްވައިފި | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.on_toast` | Loan repayment from salary is on | މުސާރައިން ލޯނު ދެއްކުން ފެށިއްޖެ | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.owed` | Still owed | ދައްކަން ބާކީ | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.owed_hint` | What you still owe on this loan today. | މިއަދު މި ލޯނުން ދައްކަން ބާކީ އަދަދު. | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.paid_off` | Paid off 🎉 | ދައްކާ ނިމިއްޖެ 🎉 | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.paused` | paused | ހުއްޓާލާފަ | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.still_owed` | still owed | ބާކީ | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.salary_loans.title` | Loan repayment from salary | މުސާރައިން ލޯނު ދެއްކުން | needs_review | Gravity Budget loan repayment from salary; please check. |
| `budget.savings.goals` | Goals | ލަނޑުދަނޑިތައް | needs_review | Gravity Budget: dollars and savings (new). |
| `budget.savings.hint` | Money put aside. No goal needed. | ވަކިކޮށް ބެހެއްޓި ފައިސާ. ލަނޑުދަނޑިއެއް ބޭނުމެއް ނޫން. | needs_review | Gravity Budget: dollars and savings (new). |
| `budget.savings.save` | Save | ސޭވްކުރައްވާ | needs_review | Gravity Budget: dollars and savings (new). |
| `budget.savings.saved_now` | Saved: {{amount}} | ސޭވްކުރެވިފައި: {{amount}} | needs_review | Gravity Budget: dollars and savings (new). |
| `budget.savings.this_month` | {{amount}} saved this month | މި މަހު {{amount}} ސޭވްކުރެވިއްޖެ | needs_review | Gravity Budget: dollars and savings (new). |
| `budget.savings.title` | My savings | އަހަރެންގެ ސޭވިންގްސް | needs_review | Gravity Budget: dollars and savings (new). |
| `budget.savings.total` | Saved in all | ޖުމްލަ ސޭވްކުރެވުނީ | needs_review | Gravity Budget: dollars and savings (new). |
| `budget.savings.usd_title` | Dollar savings | ޑޮލަރު ސޭވިންގްސް | needs_review | Gravity Budget: dollars and savings (new). |
| `budget.slip.add` | Add a photo or PDF | ފޮޓޯއެއް ނުވަތަ PDF އެއް އިތުރުކުރޭ | needs_review | Gravity Budget optional slip/receipt on records; please check. |
| `budget.slip.clear` | Clear | ފޮހެލާ | needs_review | Gravity Budget optional slip/receipt on records; please check. |
| `budget.slip.failed` | Saved. The slip did not upload, so please add it again. | ރައްކާކުރެވިއްޖެ. ސްލިޕް އަޕްލޯޑް ނުވި، އަލުން އިތުރުކުރައްވާ. | needs_review | Gravity Budget: shown when a record saved but its slip failed to upload; please check. |
| `budget.slip.has` | Slip kept | ސްލިޕް ރައްކާކޮށްފައި | needs_review | Gravity Budget optional slip/receipt on records; please check. |
| `budget.slip.label` | Slip or receipt | ސްލިޕް ނުވަތަ ރަސީދު | needs_review | Gravity Budget optional slip/receipt on records; please check. |
| `budget.slip.offline` | Saved on your phone. Add the slip again when you are online. | ފޯނުގައި ރައްކާކުރެވިއްޖެ. އިންޓަނެޓް ލިބުމުން ސްލިޕް އަލުން އިތުރުކުރައްވާ. | needs_review | Gravity Budget optional slip/receipt on records; please check. |
| `budget.slip.optional` | optional | ބޭނުންނަމަ | needs_review | Gravity Budget optional slip/receipt on records; please check. |
| `budget.slip.remove` | Remove | ފޮހެލާ | needs_review | Gravity Budget optional slip/receipt on records; please check. |
| `budget.slip.replace` | Replace | ބަދަލުކުރޭ | needs_review | Gravity Budget optional slip/receipt on records; please check. |
| `budget.slip.view` | View slip | ސްލިޕް ބަލާ | needs_review | Gravity Budget optional slip/receipt on records; please check. |
| `budget.wallet.dollars_off` | Dollars turned off | ޑޮލަރު ބަންދުކުރެވިއްޖެ | needs_review | Gravity Budget: dollars and savings (new). |
| `budget.wallet.dollars_on` | Dollars turned on | ޑޮލަރު ހުޅުވިއްޖެ | needs_review | Gravity Budget: dollars and savings (new). |
| `budget.wallet.dollars_too` | Dollars too | ޑޮލަރުވެސް | needs_review | Gravity Budget: dollars and savings (new). |
| `budget.wallet.dollars_too_hint` | Keep dollars as their own money, with their own budgets, savings and totals. Never mixed with {{currency}}. | ޑޮލަރު ވަކިން ބަލަހައްޓާ: އަމިއްލަ ބަޖެޓާއި، ސޭވިންގްސާއި، ޖުމްލަ. {{currency}} އާ ނުގުޅޭނެ. | needs_review | Gravity Budget: dollars and savings (new). |
| `budget.wallet.signup_both` | Rf and $ | ރުފިޔާ އާއި ޑޮލަރު | needs_review | Gravity Budget: dollars and savings (new). |
| `budget.wallet.signup_hint` | Rf and $ each get their own budgets and savings. You can change this later. | ރުފިޔާއަށާއި ޑޮލަރަށް ވަކިވަކި ބަޖެޓާއި ސޭވިންގްސް. ފަހުން ބަދަލުކުރެވޭނެ. | needs_review | Gravity Budget: dollars and savings (new). |
| `budget.wallet.signup_question` | Which money do you use? | ބޭނުންކުރައްވަނީ ކޮން ފައިސާއެއް؟ | needs_review | Gravity Budget: dollars and savings (new). |
| `budget.wallet.signup_rf` | Rf only | ރުފިޔާ އެކަނި | needs_review | Gravity Budget: dollars and savings (new). |
| `budget.wallet.signup_usd` | $ only | ޑޮލަރު އެކަނި | needs_review | Gravity Budget: dollars and savings (new). |
| `budget.wallet.which` | Which money? | ކޮން ފައިސާ؟ | needs_review | Gravity Budget: dollars and savings (new). |
| `business_types.retail_shop` | Shop | ފިހާރަ | needs_review | New: retail shops (stock check, barcode). |
| `business_types.supermarket` | Supermarket / big shop | ސުޕަރމާކެޓް / ބޮޑު ފިހާރަ | needs_review | New: retail shops (stock check, barcode). |
| `closing.button` | Close day | ދުވަސް ނިންމާ | needs_review | POS: end-of-day cash closing (new). |
| `closing.cash_drawer` | Cash drawer | ކޭޝް ޑްރޯވަރ | needs_review | POS: end-of-day cash closing (new). |
| `closing.cash_refunds` | Cash refunds | ކޭޝް ރީފަންޑް | needs_review | POS: end-of-day cash closing (new). |
| `closing.cash_taken` | Cash taken | ލިބުނު ކޭޝް | needs_review | POS: end-of-day cash closing (new). |
| `closing.change_given` | Change given | ދިން ބާކީ | needs_review | POS: end-of-day cash closing (new). |
| `closing.close_now` | Close the day | ދުވަސް ނިންމާ | needs_review | POS: end-of-day cash closing (new). |
| `closing.closed_toast` | Day closed (#{{number}}). | ދުވަސް ނިންމައިފި (#{{number}}). | needs_review | POS: end-of-day cash closing (new). |
| `closing.counted_cash` | Cash counted | ގުނި ކޭޝް | needs_review | POS: end-of-day cash closing (new). |
| `closing.counted_hint` | Count all the notes and coins in the drawer. | ޑްރޯވަރުގައިވާ ހުރިހާ ނޯޓާއި ފައިސާ ގުނާލައްވާ. | needs_review | POS: end-of-day cash closing (new). |
| `closing.counted_short` | Counted | ގުނި | needs_review | POS: end-of-day cash closing (new). |
| `closing.difference` | Difference | ތަފާތު | needs_review | POS: end-of-day cash closing (new). |
| `closing.exact` | Exact | ހަމަ | needs_review | POS: end-of-day cash closing (new). |
| `closing.expected_cash` | Cash that should be in the drawer | ޑްރޯވަރުގައި ހުންނަންޖެހޭ ކޭޝް | needs_review | POS: end-of-day cash closing (new). |
| `closing.expected_short` | Expected | ހުންނަންޖެހޭ | needs_review | POS: end-of-day cash closing (new). |
| `closing.kept_float` | Float left for tomorrow | މާދަމާއަށް ބާއްވާ ފްލޯޓް | needs_review | POS: end-of-day cash closing (new). |
| `closing.kept_hint` | Cash you leave in the drawer for change tomorrow (optional). | މާދަމާ ބާކީ ދޭން ޑްރޯވަރުގައި ބާއްވާ ކޭޝް (ބޭނުންނަމަ). | needs_review | POS: end-of-day cash closing (new). |
| `closing.list_subtitle` | Every end-of-day cash count: what should be in the drawer, what was counted, and any shortage. | ކޮންމެ ދުވަހެއްގެ ކޭޝް ގުނުން: ހުންނަންޖެހޭ ވަރު، ގުނި ވަރު، އަދި މަދުވި ވަރު. | needs_review | POS: end-of-day cash closing (new). |
| `closing.list_title` | Day closing | ދުވަސް ނިންމުން | needs_review | POS: end-of-day cash closing (new). |
| `closing.money_in` | Money received | ލިބުނު ފައިސާ | needs_review | POS: end-of-day cash closing (new). |
| `closing.none` | No day closed yet. | އަދި އެއްވެސް ދުވަހެއް ނިންމާފައެއް ނުވޭ. | needs_review | POS: end-of-day cash closing (new). |
| `closing.none_hint` | At the end of the day, tap Close day on the POS. | ދުވަސް ނިމުމުން POS ގައި "ދުވަސް ނިންމާ" ފިއްތަވާ. | needs_review | POS: end-of-day cash closing (new). |
| `closing.note` | Note | ނޯޓް | needs_review | POS: end-of-day cash closing (new). |
| `closing.nothing_yet` | Nothing received yet. | އަދި އެއްވެސް ފައިސާއެއް ނުލިބޭ. | needs_review | POS: end-of-day cash closing (new). |
| `closing.opening_float` | Float from last closing | ކުރީ ފަހަރު ބޭއްވި ފްލޯޓް | needs_review | POS: end-of-day cash closing (new). |
| `closing.over` | {{amount}} over | {{amount}} ގިނަ | needs_review | POS: end-of-day cash closing (new). |
| `closing.period` | From {{from}} to {{to}} | {{from}} އިން {{to}} އަށް | needs_review | POS: end-of-day cash closing (new). |
| `closing.print_title` | Day closing | ދުވަސް ނިންމުން | needs_review | POS: end-of-day cash closing (new). |
| `closing.sales` | Sales | ވިއްކުން | needs_review | POS: end-of-day cash closing (new). |
| `closing.sales_n` | {{n}} sales · {{amount}} | {{n}} ވިއްކުން · {{amount}} | needs_review | POS: end-of-day cash closing (new). |
| `closing.sales_total` | Sales total | ޖުމްލަ ވިއްކުން | needs_review | POS: end-of-day cash closing (new). |
| `closing.short` | {{amount}} short | {{amount}} މަދު | needs_review | POS: end-of-day cash closing (new). |
| `closing.short_total` | Total short in this list: {{amount}} | މި ލިސްޓުގައި ޖުމްލަ މަދުވި ވަރު: {{amount}} | needs_review | POS: end-of-day cash closing (new). |
| `closing.sign_cashier` | Cashier | ކޭޝިއަރ | needs_review | POS: end-of-day cash closing (new). |
| `closing.sign_manager` | Manager | މެނޭޖަރ | needs_review | POS: end-of-day cash closing (new). |
| `closing.title` | Close the day | ދުވަސް ނިންމުން | needs_review | POS: end-of-day cash closing (new). |
| `common.done` | Done | ނިމިއްޖެ | needs_review | Button that closes a finished step. |
| `common.exit_fullscreen` | Exit full screen | ފުލް ސްކްރީނުން ނިކުމެވޭ | needs_review | New: full screen button in the top bar and POS. |
| `common.fullscreen` | Full screen | ފުލް ސްކްރީން | needs_review | New: full screen button in the top bar and POS. |
| `common.more` | More | އިތުރަށް | needs_review | New: Gravity phone layout. |
| `common.show_all` | Show all ({{count}}) | ހުރިހާ އެއްޗެއް ދައްކާ ({{count}}) | needs_review | New: Super Admin menu (long project list). |
| `common.show_less` | Show less | މަދުން ދައްކާ | needs_review | New: Super Admin menu (long project list). |
| `common.update_available` | A new version of OceanX is available. | OceanX ގެ އައު ވަރޝަނެއް ލިބެން އެބައޮތް. | needs_review | Bar shown when an update is published while the app is open. |
| `credit_note.for_bill` | For bill | ބިލަށް | needs_review | GST types, TINs and credit notes. |
| `credit_note.issued_by` | Issued by | ނެރުނު ފަރާތް | needs_review | GST types, TINs and credit notes. |
| `credit_note.item` | Item | އައިޓަމް | needs_review | GST types, TINs and credit notes. |
| `credit_note.paid_back_by` | Paid back by | އަނބުރާ ދިން ގޮތް | needs_review | GST types, TINs and credit notes. |
| `credit_note.qty` | Qty | އަދަދު | needs_review | GST types, TINs and credit notes. |
| `credit_note.rate` | GST rate | ޖީއެސްޓީ ރޭޓް | needs_review | GST types, TINs and credit notes. |
| `credit_note.reason` | Reason | ސަބަބު | needs_review | GST types, TINs and credit notes. |
| `credit_note.received_by` | Received by (customer) | ލިބުނު ފަރާތް (ކަސްޓަމަރު) | needs_review | GST types, TINs and credit notes. |
| `credit_note.service_charge_share` | Service charge share | ސަރވިސް ޗާޖުގެ ބައި | needs_review | GST types, TINs and credit notes. |
| `credit_note.tax` | GST | ޖީއެސްޓީ | needs_review | GST types, TINs and credit notes. |
| `credit_note.tin` | TIN | TIN | needs_review | GST types, TINs and credit notes. |
| `credit_note.title` | Credit note | ކްރެޑިޓް ނޯޓް | needs_review | GST types, TINs and credit notes. |
| `credit_note.to` | Customer | ކަސްޓަމަރު | needs_review | GST types, TINs and credit notes. |
| `credit_note.total` | Total credited | ޖުމްލަ ކްރެޑިޓް | needs_review | GST types, TINs and credit notes. |
| `credit_note.value` | Value | އަގު | needs_review | GST types, TINs and credit notes. |
| `credit_note.value_excl` | Value before GST | ޖީއެސްޓީގެ ކުރިން އަގު | needs_review | GST types, TINs and credit notes. |
| `credit_note.walk_in` | Walk-in customer | ވޯކް-އިން ކަސްޓަމަރު | needs_review | GST types, TINs and credit notes. |
| `credit.amount_paid` | Amount paid | ދެއްކި އަދަދު | needs_review | New: part payments of dues and payment receipt. |
| `credit.due_label` | Due | ދައްކަންޖެހޭ | needs_review | New: part payments of dues and payment receipt. |
| `credit.fifo_hint` | The payment is applied to the oldest unpaid bills first (credit sales and invoices). | ފައިސާ އެންމެ ފުރަތަމަ ކަނޑައެޅޭނީ ނުދައްކާ ހުރި އެންމެ ދުވަސްވީ ކްރެޑިޓް ވިއްކުންތަކަށެވެ. | needs_review | English changed: payments now also pay invoices, not only credit sales. Please update the Dhivehi. |
| `credit.fully_paid` | Fully paid | ފުރިހަމައަށް ދައްކާފައި | needs_review | New: part payments of dues and payment receipt. |
| `credit.more_than_due` | More than the amount due | ދައްކަންޖެހޭ އަދަދަށްވުރެ ގިނަ | needs_review | New: part payments of dues and payment receipt. |
| `credit.paid_now` | Paid now | މިހާރު ދެއްކި | needs_review | New: part payments of dues and payment receipt. |
| `credit.paid_towards` | Paid towards | ދެއްކީ މިއަށް | needs_review | New: part payments of dues and payment receipt. |
| `credit.pay_full` | Full amount | ފުރިހަމަ އަދަދު | needs_review | New: part payments of dues and payment receipt. |
| `credit.pay_half` | Half | ބައި | needs_review | New: part payments of dues and payment receipt. |
| `credit.payment_receipt` | Payment receipt | ފައިސާ ލިބުނު ރަސީދު | needs_review | New: part payments of dues and payment receipt. |
| `credit.print_receipt` | Print receipt | ރަސީދު ޕްރިންޓްކުރޭ | needs_review | New: part payments of dues and payment receipt. |
| `credit.remaining_after` | Remaining after this payment | މި ފައިސާ ދެއްކުމަށްފަހު ބާކީ | needs_review | New: part payments of dues and payment receipt. |
| `credit.still_due` | Still due | އަދިވެސް ދައްކަންޖެހޭ | needs_review | New: part payments of dues and payment receipt. |
| `credit.total_due_now` | Total due now | މިހާރު ދައްކަންޖެހޭ ޖުމްލަ | needs_review | New: part payments of dues and payment receipt. |
| `customers.kind` | Customer type | ކަސްޓަމަރުގެ ބާވަތް | needs_review | New: company and government accounts (PO / PV). |
| `customers.kind_hint` | Companies and government offices usually buy on invoice and pay later by PO and payment voucher. | ކުންފުނިތަކާއި ސަރުކާރު އޮފީސްތަކުން އާންމުކޮށް ގަންނަނީ އިންވޮއިހަށް، ފަހުން ޕީއޯ އާއި ޕޭމަންޓް ވައުޗަރުން ފައިސާ ދައްކައިގެން. | needs_review | New: company and government accounts (PO / PV). |
| `customers.kinds.all` | All customer types | ހުރިހާ ބާވަތެއް | needs_review | New: company and government accounts (PO / PV). |
| `customers.kinds.company` | Company | ކުންފުނި | needs_review | New: company and government accounts (PO / PV). |
| `customers.kinds.government` | Government office | ސަރުކާރު އޮފީސް | needs_review | New: company and government accounts (PO / PV). |
| `customers.kinds.person` | Person | ފަރުދެއް | needs_review | New: company and government accounts (PO / PV). |
| `customers.org_name` | Name of company or office | ކުންފުނީގެ ނުވަތަ އޮފީހުގެ ނަން | needs_review | New: company and government accounts (PO / PV). |
| `documents.add_customer_ref` | Add PO number | ޕީއޯ ނަންބަރު އިތުރުކުރައްވާ | needs_review | New: company and government accounts (PO / PV). |
| `documents.add_details` | Add details | ތަފްޞީލު އިތުރުކުރޭ | needs_review | New: Gravity phone layout. |
| `documents.add_line` | Add line | ލައިނެއް އިތުރުކުރޭ | needs_review | New: Gravity (quotation & invoice generator). |
| `documents.customer_ref` | PO / reference no. | ޕީއޯ / ރެފަރެންސް ނަންބަރު | needs_review | New: company and government accounts (PO / PV). |
| `documents.customer_ref_hint` | The customer's purchase order or tender number. | ކަސްޓަމަރުގެ ޕަރޗޭސް އޯޑަރު ނުވަތަ ޓެންޑަރ ނަންބަރު. | needs_review | New: company and government accounts (PO / PV). |
| `documents.item_placeholder` | Item or service | އައިޓަމް ނުވަތަ ޚިދުމަތް | needs_review | New: Gravity phone layout. |
| `documents.more_options` | More options | އިތުރު އޮޕްޝަންތައް | needs_review | New: Gravity phone layout. |
| `documents.server_totals_hint` | Totals are recalculated by the server when you save. | ސޭވްކުރާއިރު ޖުމްލަތައް ސާވަރުން އަލުން ހިސާބުކުރާނެ. | needs_review | Technical note mentioning the server (ސާވަރު, as in existing settings.hints.tax). |
| `errors.payroll_period_exists` | A salary sheet for this month already exists. | މި މަހުގެ މުސާރަ ޝީޓެއް ކުރިން ހަދާފައި އެބައޮތް. | needs_review | Plain translation using existing app terms. |
| `expenses.categories.ingredients` | Ingredients | ކާނާގެ ތަކެތި | needs_review | ކާނާގެ ތަކެތި; see products.types.ingredient. |
| `expenses.payee` | Paid to | ފައިސާ ދިން ފަރާތް | needs_review | Paid to: ފައިސާ ދިން ފަރާތް. |
| `flow.accounts` | Gravity Flow accounts | Gravity Flow އެކައުންޓްތައް | needs_review | New: Gravity Flow. |
| `flow.accounts_subtitle` | People and businesses using Gravity Flow for income and expenses. | އާމްދަނީއާއި ޚަރަދަށް Gravity Flow ބޭނުންކުރާ ފަރާތްތައް. | needs_review | New: Gravity Flow. |
| `flow.active_accounts` | Active Gravity Flow accounts | ހަރަކާތްތެރި Gravity Flow އެކައުންޓްތައް | needs_review | New: Gravity Flow. |
| `flow.add` | Add | އިތުރުކުރޭ | needs_review | New: Gravity Flow. |
| `flow.add_expense` | Add expense | ޚަރަދު ލިޔުއްވާ | needs_review | New: Gravity Flow. |
| `flow.add_income` | Add income | އާމްދަނީ ލިޔުއްވާ | needs_review | New: Gravity Flow. |
| `flow.all` | All | ހުރިހާ | needs_review | New: Gravity Flow. |
| `flow.all_categories` | All categories | ހުރިހާ ބާވަތެއް | needs_review | New: Gravity Flow. |
| `flow.aside_1` | Add income and expenses in seconds | ސިކުންތުކޮޅެއްގައި އާމްދަނީއާއި ޚަރަދު ލިޔެވޭނެ | needs_review | New: Gravity Flow. |
| `flow.aside_2` | Profit for every day and the whole month | ކޮންމެ ދުވަހެއްގެ އަދި މުޅި މަހުގެ ފައިދާ | needs_review | New: Gravity Flow. |
| `flow.aside_3` | Every past month kept | ކުރީގެ ހުރިހާ މަހެއް ރައްކާވެފައި | needs_review | New: Gravity Flow. |
| `flow.aside_title` | Know every day if you are making money. | ފައިދާ ލިބޭތޯ ކޮންމެ ދުވަހަކު އެނގޭނެ. | needs_review | New: Gravity Flow. |
| `flow.business_name` | Your business or your name | ތިބާގެ ވިޔަފާރި ނުވަތަ ނަން | needs_review | New: Gravity Flow. |
| `flow.business_name_hint` | Shown at the top of your screens. | ސްކްރީނުގެ މަތީގައި ފެންނާނެ. | needs_review | New: Gravity Flow. |
| `flow.categories` | Categories | ބާވަތްތައް | needs_review | New: Gravity Flow. |
| `flow.categories_hint` | Group your income and expenses. Removing one keeps its records. | އާމްދަނީއާއި ޚަރަދު ބާވަތްތަކަށް ބަހާލައްވާ. ބާވަތެއް ފޮހެލިޔަސް ރެކޯޑްތައް ހުންނާނެ. | needs_review | New: Gravity Flow. |
| `flow.console` | Gravity Flow console | Gravity Flow ކޮންސޯލް | needs_review | New: Gravity Flow. |
| `flow.daily_chart` | Profit of each day this month | މި މަހުގެ ކޮންމެ ދުވަހެއްގެ ފައިދާ | needs_review | New: Gravity Flow. |
| `flow.daily_profit` | Daily profit | ދުވަހުގެ ފައިދާ | needs_review | New: Gravity Flow. |
| `flow.edit` | Change | ބަދަލުކުރޭ | needs_review | New: Gravity Flow. |
| `flow.expense` | Expense | ޚަރަދު | needs_review | New: Gravity Flow. |
| `flow.expenses` | Expenses | ޚަރަދު | needs_review | New: Gravity Flow. |
| `flow.income` | Income | އާމްދަނީ | needs_review | New: Gravity Flow. |
| `flow.last_12` | Last 12 months | ފަހުގެ 12 މަސް | needs_review | New: Gravity Flow. |
| `flow.latest` | Latest | އެންމެ ފަހުގެ | needs_review | New: Gravity Flow. |
| `flow.loss` | Loss | ގެއްލުން | needs_review | New: Gravity Flow. |
| `flow.margin` | Profit margin | ފައިދާގެ ނިސްބަތް | needs_review | New: Gravity Flow. |
| `flow.margin_hint` | Profit ÷ income | ފައިދާ ÷ އާމްދަނީ | needs_review | New: Gravity Flow. |
| `flow.month_chart` | Profit so far this month, day by day | މި މަހު މިހާތަނަށް ލިބުނު ފައިދާ، ދުވަހުން ދުވަހަށް | needs_review | New: Gravity Flow. |
| `flow.month_profit` | Profit this month | މި މަހުގެ ފައިދާ | needs_review | New: Gravity Flow. |
| `flow.month_profit_hint` | Adds up each day from the 1st. Above the line is profit, below is loss. A new graph starts every month. | 1 ވަނަ ދުވަހުން ފެށިގެން ޖަމާވަނީ. ރޮނގުގެ މަތީ ފައިދާ، ތިރީ ގެއްލުން. ކޮންމެ މަހަކު އައު ގްރާފެއް ފެށޭނެ. | needs_review | New: Gravity Flow. |
| `flow.months_chart` | Income, expenses and profit by month | މަހުން މަހަށް އާމްދަނީ، ޚަރަދާއި ފައިދާ | needs_review | New: Gravity Flow. |
| `flow.months_subtitle` | Every month so far. Tap a month to see its days. | މިހާތަނަށް ހުރިހާ މަހެއް. ދުވަސްތައް ބެއްލެވުމަށް މަހަކަށް ފިތާލައްވާ. | needs_review | New: Gravity Flow. |
| `flow.nav_months` | Months | މަސްތައް | needs_review | New: Gravity Flow. |
| `flow.nav_transactions` | Transactions | މުޢާމަލާތްތައް | needs_review | New: Gravity Flow. |
| `flow.new_account` | New Gravity Flow account | އައު Gravity Flow އެކައުންޓެއް | needs_review | New: Gravity Flow. |
| `flow.new_category` | New category | އައު ބާވަތެއް | needs_review | New: Gravity Flow. |
| `flow.next` | Next | ދެން | needs_review | New: Gravity Flow. |
| `flow.no_account` | New to Gravity Flow? | Gravity Flow އަށް އަލެއްތަ؟ | needs_review | New: Gravity Flow. |
| `flow.no_results` | Nothing here. | އެއްވެސް އެއްޗެއް ނެތް. | needs_review | New: Gravity Flow. |
| `flow.nothing_month` | Nothing recorded in {{month}} yet. | {{month}} ގައި އަދި އެއްވެސް އެއްޗެއް ނުލިޔެވޭ. | needs_review | New: Gravity Flow. |
| `flow.nothing_today` | Nothing recorded today yet. | މިއަދު އަދި އެއްވެސް އެއްޗެއް ރެކޯޑުކޮށްފައެއް ނުވޭ. | needs_review | Gravity Flow: today-only dashboard. |
| `flow.page_of` | Page {{page}} of {{pages}} · {{total}} | {{pages}} ން {{page}} ވަނަ ޞަފްޙާ · {{total}} | needs_review | New: Gravity Flow. |
| `flow.payments` | Gravity Flow payments | Gravity Flow ޕޭމަންޓްތައް | needs_review | New: Gravity Flow. |
| `flow.plan_title` | Gravity Flow plan | Gravity Flow ޕްލޭން | needs_review | New: Gravity Flow. |
| `flow.prev` | Previous | ކުރީގެ | needs_review | New: Gravity Flow. |
| `flow.previous_months` | Previous months | ކުރީގެ މަސްތައް | needs_review | New: Gravity Flow. |
| `flow.profit` | Profit | ފައިދާ | needs_review | New: Gravity Flow. |
| `flow.register_subtitle` | See your income, expenses and profit every day. Free trial, no card needed. | ކޮންމެ ދުވަހަކު ތިބާގެ އާމްދަނީ، ޚަރަދާއި ފައިދާ ބައްލަވާ. ހިލޭ ޓްރަޔަލް. | needs_review | New: Gravity Flow. |
| `flow.register_title` | Create your Gravity Flow account | Gravity Flow އެކައުންޓް ހައްދަވާ | needs_review | New: Gravity Flow. |
| `flow.remove_category` | Remove this category? | މި ބާވަތް ފޮހެލަންތަ؟ | needs_review | New: Gravity Flow. |
| `flow.remove_category_body` | Its records stay, with the same name, in every total. | އޭގެ ރެކޯޑްތައް ހުރިހާ ޖުމްލައެއްގައި އެ ނަމުގައި ހުންނާނެ. | needs_review | New: Gravity Flow. |
| `flow.same_as_last` | Same as last month | ކުރީ މަހާ އެއްފަދަ | needs_review | New: Gravity Flow. |
| `flow.same_as_yesterday` | Same as yesterday | އިއްޔާ އެއްވަރު | needs_review | Gravity Flow: today-only dashboard. |
| `flow.search` | Search notes or categories | ނޯޓު ނުވަތަ ބާވަތް ހޯދާ | needs_review | New: Gravity Flow. |
| `flow.see_month` | This month | މި މަސް | needs_review | Gravity Flow: today-only dashboard. |
| `flow.see_records` | All records in {{month}} | {{month}} ގެ ހުރިހާ ރެކޯޑެއް | needs_review | Gravity Flow: today-only dashboard. |
| `flow.signups_subtitle` | Everyone who signed up for Gravity Flow. They start at once, no approval needed. Their details stay here even after an unpaid trial is deleted. | Gravity Flow އަށް ސައިން އަޕްވި ހުރިހާ ފަރާތެއް. އެޕްރޫވަލެއް ނެތި ވަގުތުން ފެށޭނެ. ފައިސާ ނުދައްކާ ޓްރަޔަލް ފޮހެލުމަށްފަހުވެސް މަޢުލޫމާތު މިތާ ހުންނާނެ. | needs_review | Super Admin: Flow sign-ups page (new). |
| `flow.signups_title` | Gravity Flow sign-ups | Gravity Flow ސައިން އަޕްތައް | needs_review | Super Admin: Flow sign-ups page (new). |
| `flow.sort` | Sort | ތަރުތީބު | needs_review | New: Gravity Flow. |
| `flow.sort_largest` | Largest first | އެންމެ ބޮޑު އަދަދު ކުރިން | needs_review | New: Gravity Flow. |
| `flow.sort_newest` | Newest first | އެންމެ އައު އެއްޗެއް ކުރިން | needs_review | New: Gravity Flow. |
| `flow.sort_oldest` | Oldest first | އެންމެ ބާ އެއްޗެއް ކުރިން | needs_review | New: Gravity Flow. |
| `flow.sort_smallest` | Smallest first | އެންމެ ކުޑަ އަދަދު ކުރިން | needs_review | New: Gravity Flow. |
| `flow.tagline` | Income, expenses & profit | އާމްދަނީ، ޚަރަދާއި ފައިދާ | needs_review | New: Gravity Flow. |
| `flow.tap_day` | Tap a day to see it | ދުވަހަކަށް ފިތާލައްވާ | needs_review | New: Gravity Flow. |
| `flow.this_month` | This month | މި މަސް | needs_review | New: Gravity Flow. |
| `flow.today` | Today | މިއަދު | needs_review | Gravity Flow: today-only dashboard. |
| `flow.today_records` | Today's records | މިއަދުގެ ރެކޯޑުތައް | needs_review | Gravity Flow: today-only dashboard. |
| `flow.type` | Type | ބާވަތް | needs_review | New: Gravity Flow. |
| `flow.vs_last` | vs last month | ކުރީ މަހާ އަޅާބަލާއިރު | needs_review | New: Gravity Flow. |
| `flow.vs_yesterday` | vs yesterday | އިއްޔެއާ އަޅާބަލާއިރު | needs_review | Gravity Flow: today-only dashboard. |
| `fuel.accounts` | Fuel sheds | ތެޔޮ ފިހާރަތައް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.accounts_subtitle` | Sheds using Theyo Fihaara, their trial and plan. | ތެޔޮ ފިހާރަ ބޭނުންކުރާ ފިހާރަތައް، އެމީހުންގެ ޓްރަޔަލް އަދި ޕްލޭން. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.active_accounts` | Fuel sheds | ތެޔޮ ފިހާރަތައް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.aside_1` | Meters, cash and tank dips checked at every close | ކޮންމެ ބަންދުކުރުމެއްގައި މީޓަރު، ނަގުދު އަދި ޓޭންކު ޑިޕް ބެލޭނެ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.aside_2` | Credit customers and government invoices in one place | ދަރަނި ކަސްޓަމަރުން އަދި ސަރުކާރުގެ އިންވޮއިސް އެއްތަނެއްގައި | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.aside_3` | For one-nozzle island sheds and busy harbours | އެއް ނޮޒަލްގެ ރަށު ފިހާރައަށާއި ބުރަ ބަނދަރުތަކަށް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.aside_title` | Know every litre and every rufiyaa. | ކޮންމެ ލީޓަރެއް އަދި ކޮންމެ ރުފިޔާއެއް އެނގޭނެ. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.console` | Theyo Fihaara console | ތެޔޮ ފިހާރަ ކޮންސޯލް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.credit.add` | Add customer | ކަސްޓަމަރެއް އިތުރުކުރޭ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.credit.amount` | Amount (MVR) | އަދަދު (ރ.) | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.credit.edit` | Edit customer | ކަސްޓަމަރު ބަދަލުކުރޭ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.credit.empty` | No credit customers yet | އަދި ދަރަނި ކަސްޓަމަރުން ނެތް | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.credit.empty_body` | Add the boats, councils and companies that buy now and pay later. | މިހާރު ގަނެ ފަހުން ފައިސާ ދައްކާ ދޯނިތަކާއި ކައުންސިލްތަކާއި ކުންފުނިތައް އިތުރުކުރޭ. | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.credit.limit` | Credit limit (MVR) | ދަރަނީގެ ލިމިޓް (ރ.) | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.credit.limit_hint` | The most they may owe. Leave empty for no limit. | ދަރަނި ވެވޭނެ އެންމެ ގިނަ އަދަދު. ލިމިޓެއް ނެތްނަމަ ހުސްކޮށް ބާއްވާ. | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.credit.name` | Name | ނަން | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.credit.name_hint` | A boat, a council, a company or a person | ދޯންޏެއް، ކައުންސިލެއް، ކުންފުންޏެއް ނުވަތަ މީހެއް | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.credit.no_history` | No fuel or payments yet. | އަދި ތެލާއި ފައިސާ ނެތް. | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.credit.owed` | owed | ދަރަނި | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.credit.owes` | owes {{amount}} | ދަރަނި {{amount}} | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.credit.owes_now` | {{name}} owes {{amount}} | {{name}} ގެ ދަރަނި {{amount}} | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.credit.paid_row` | Paid ({{method}}) | ދެއްކި ({{method}}) | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.credit.payment_saved` | Payment saved | ފައިސާ ލިޔެވިއްޖެ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.credit.saved` | Customer saved | ކަސްޓަމަރު ސޭވްކުރެވިއްޖެ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.credit.subtitle` | Owed to you: {{total}} | ތިބާއަށް ލިބެން ޖެހޭ: {{total}} | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.credit.take_payment` | Take payment | ފައިސާ ބަލައިގަނޭ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.all_sales` | All sales | ހުރިހާ ވިއްކުމެއް | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.cash_hint` | Card and transfer: {{card}} | ކާޑާއި ޓްރާންސްފަރ: {{card}} | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.cash_today` | Cash today | މިއަދުގެ ނަގުދު | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.latest` | Latest sales | އެންމެ ފަހުގެ ވިއްކުން | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.litres_today` | Litres today | މިއަދު ލީޓަރު | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.low_alert` | Order fuel soon: {{tanks}}. | އަވަހަށް ތެޔޮ އޯޑަރުކުރޭ: {{tanks}}. | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.no_sales` | No sales yet today. | މިއަދު އަދި ވިއްކާފައެއް ނެތް. | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.not_set_up` | The shed is not set up yet | ފިހާރަ އަދި ސެޓްކޮށްފައެއް ނެތް | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.not_set_up_body` | The owner sets the prices, tanks and nozzles first. | ފުރަތަމަ ވެރިފަރާތުން އަގުތަކާއި ޓޭންކާއި ނޮޒަލް ސެޓްކުރާނެ. | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.owed` | Owed to you | ތިބާއަށް ލިބެން ޖެހޭ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.owed_hint_one` | {{count}} customer | {{count}} ކަސްޓަމަރު | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.owed_hint_other` | {{count}} customers | {{count}} ކަސްޓަމަރުން | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.paid_today` | Paid today | މިއަދު ދެއްކި ގޮތް | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.per_litre` | {{price}} / L | {{price}} / ލީޓަރު | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.plan` | Plan | ޕްލޭން | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.plan_until` | until {{date}} | {{date}} އަށް | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.sales_count_one` | {{count}} sale | {{count}} ވިއްކުން | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.sales_count_other` | {{count}} sales | {{count}} ވިއްކުން | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.sales_today` | Sales today | މިއަދުގެ ވިއްކުން | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.see_tanks` | Deliveries and dips | ތެޔޮ އައުމާއި ޑިޕް | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.shed` | Your shed | ތިބާގެ ފިހާރަ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.tanks` | Tanks | ޓޭންކުތައް | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.today` | Today | މިއަދު | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.week` | Last 7 days | ފަހުގެ 7 ދުވަސް | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.dash.week_empty` | Bars appear as you sell. | ވިއްކާވަރަކަށް ބާރު ފެންނާނެ. | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.diesel` | Diesel | ޑީސަލް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.display.amount` | MVR | ރ. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.display.litres` | Litres | ލީޓަރު | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.display.price` | Price / L | އަގު / ލީޓަރު | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.display.pump` | Pump 2 · Petrol · filling | ޕަމްޕު 2 · ޕެޓްރޯލް · ޖަހަމުން | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.home.body` | We are setting up the system for your shed. The OceanX team will contact you before it starts. | ތިބާގެ ފިހާރައަށް ސިސްޓަމް ތައްޔާރުކުރަމުން. ފެށުމުގެ ކުރިން OceanX ޓީމުން ގުޅާނެ. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.home.coming` | What you will use | ތިބާ ބޭނުންކުރާނެ އެއްޗެހި | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.home.nozzles_n_one` | {{count}} nozzle | {{count}} ނޮޒަލް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.home.nozzles_n_other` | {{count}} nozzles | {{count}} ނޮޒަލް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.home.plan` | Plan: {{plan}} · until {{date}} | ޕްލޭން: {{plan}} · {{date}} އާ ހަމައަށް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.home.ready_body` | Selling at the till comes next. Your prices, tanks and nozzles are ready for it. | ކައުންޓަރުން ވިއްކުން އަންނަނީ ދެން. އަގުތަކާއި ޓޭންކާއި ނޮޒަލް އޭގެ ކުރިން ތައްޔާރު. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.home.ready_title` | Your shed is set up | ތިބާގެ ފިހާރަ ސެޓްކުރެވިއްޖެ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.home.step_credit` | Credit customers and money owed | ދަރަނި ކަސްޓަމަރުން އަދި ލިބެންޖެހޭ ފައިސާ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.home.step_quotes` | Quotations and invoices for government offices | ސަރުކާރު އޮފީސްތަކަށް ކޯޓޭޝަން އަދި އިންވޮއިސް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.home.step_reports` | Shift close, daily sales and profit reports | ޝިފްޓް ބަންދުކުރުން، ދުވަހުގެ ވިއްކުން އަދި ފައިދާގެ ރިޕޯޓު | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.home.step_tanks` | Tanks, dips and deliveries, or drums for small sheds | ޓޭންކު، ޑިޕް އަދި ޑެލިވަރީ، ނުވަތަ ކުދި ފިހާރަތަކަށް ފީފާ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.home.step_till` | Sell fuel at the till: walk-in, credit and new customers | ކައުންޓަރުން ތެޔޮ ވިއްކުން: އާންމު، ދަރަނި އަދި އައު ކަސްޓަމަރުން | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.home.title` | Your Theyo Fihaara account is ready | ތިބާގެ ތެޔޮ ފިހާރަ އެކައުންޓް ތައްޔާރު | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.login_subtitle` | Sign in to your shed. | ތިބާގެ ފިހާރައަށް ސައިން އިން ކުރައްވާ. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.name` | Theyo Fihaara | ތެޔޮ ފިހާރަ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.nav_credit` | Credit customers | ދަރަނި ކަސްޓަމަރުން | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.nav_settings` | Shed settings | ފިހާރައިގެ ސެޓިންގްސް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.nav_tanks` | Tanks | ޓޭންކުތައް | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.nav_till` | Till | ވިއްކާތަން | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.new_account` | New fuel shed | އައު ތެޔޮ ފިހާރައެއް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.no_account` | New shed? | އައު ފިހާރައެއް؟ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.pay.card` | Card | ކާޑު | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.pay.cash` | Cash | ނަގުދު | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.pay.credit` | Credit | ދަރަނި | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.pay.transfer` | Transfer | ޓްރާންސްފަރ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.payments` | Theyo Fihaara payments | ތެޔޮ ފިހާރަ ފައިސާ ދެއްކުން | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.pending_body` | Thank you, {{name}}. The OceanX team will call you to set up your shed. You can sign in here any time. | ޝުކުރިއްޔާ، {{name}}. ތިބާގެ ފިހާރަ ސެޓްކުރުމަށް OceanX ޓީމުން ގުޅާނެ. ކޮންމެ ވަގުތެއްގައި މިތާނގައި ސައިން އިން ކުރެވޭނެ. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.pending_title` | We got your request | ތިބާގެ އެދުން ލިބިއްޖެ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.petrol` | Petrol | ޕެޓްރޯލް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.plan_title` | Theyo Fihaara plan | ތެޔޮ ފިހާރަ ޕްލޭން | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.reg.after` | You can start right away. The OceanX team can help you set up your pumps and tanks. | ވަގުތުން ފެށޭނެ. ޕަމްޕާއި ޓޭންކު ސެޓްކުރުމަށް OceanX ޓީމުން އެހީތެރިވެދެވޭނެ. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.reg.drums` | Drums | ފީފާ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.reg.island` | Island and atoll | ރަށާއި އަތޮޅު | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.reg.island_placeholder` | e.g. Thinadhoo, Gaafu Dhaalu | މިސާލު: ތިނަދޫ، ގދ. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.reg.nozzles` | How many nozzles? | ނޮޒަލް ކިތައް؟ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.reg.phone` | Phone (Viber) | ފޯނު (ވައިބަރ) | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.reg.section_shed` | Your shed | ތިބާގެ ފިހާރަ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.reg.section_you` | You | ތިބާ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.reg.stock` | Fuel is kept in | ތެޔޮ ބަހައްޓަނީ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.reg.submit` | Create my shed account | ފިހާރައިގެ އެކައުންޓް ހަދާ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.reg.tanks` | Tanks | ޓޭންކު | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.register_subtitle` | Your shed account opens right away, with a free trial. | ތިބާގެ ފިހާރައިގެ އެކައުންޓް ވަގުތުން ހުޅުވޭނެ، ހިލޭ ޓްރަޔަލަކާއެކު. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.register_title` | Get Theyo Fihaara for your shed | ތިބާގެ ފިހާރައަށް ތެޔޮ ފިހާރަ ހޯދާ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.request_account` | Create an account | އެކައުންޓެއް ހަދާ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.sa.create` | Open shed account | ފިހާރައިގެ އެކައުންޓް ހުޅުވާ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.sa.shed_name` | Shed name | ފިހާރައިގެ ނަން | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.settings_subtitle` | How your shed works, prices, tanks, nozzles and extras. | ފިހާރަ ހިންގާ ގޮތް، އަގުތައް، ޓޭންކު، ނޮޒަލް އަދި އެހެނިހެން. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.settings_title` | Shed settings | ފިހާރައިގެ ސެޓިންގްސް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.add_nozzle` | Add a nozzle | ނޮޒަލެއް އިތުރުކުރޭ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.add_tank` | Add a tank or drums | ޓޭންކެއް ނުވަތަ ފީފާ އިތުރުކުރޭ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.back` | Back | ފަހަތަށް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.capacity` | Holds (litres) | ހިފާ މިންވަރު (ލީޓަރު) | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.capacity_drums` | All drums hold (litres) | ހުރިހާ ފީފާއެއް ހިފާ މިންވަރު (ލީޓަރު) | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.cash_tol` | Cash difference allowed (MVR) | ހުއްދަ ނަގުދު ތަފާތު (ރ.) | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.credit` | Credit customers | ދަރަނި ކަސްޓަމަރުން | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.credit_hint` | Sell now, they pay later. | މިހާރު ވިއްކާ، ފަހުން ފައިސާ ދައްކާނެ. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.default_drums` | {{fuel}} drums | {{fuel}} ފީފާ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.default_tank` | {{fuel}} tank | {{fuel}} ޓޭންކް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.delivery` | Delivery charge | ޑެލިވަރީ ފީ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.delivery_amount` | Amount (MVR) | އަދަދު (ރ.) | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.delivery_fixed` | Fixed | ފިކްސް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.delivery_hint` | Its own line on the bill. Staff can change it on each sale. | ބިލުގައި ވަކި ލައިނެއް. ކޮންމެ ވިއްކުމެއްގައި މުވައްޒަފުންނަށް ބަދަލުކުރެވޭނެ. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.delivery_per_litre` | Per litre | ލީޓަރަކަށް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.drum_size` | One drum (litres) | އެއް ފީފާ (ލީޓަރު) | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.extras_title` | What else do you use? | އިތުރަށް ބޭނުންކުރަނީ ކޮން އެއްޗެއް؟ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.finish` | Finish set-up | ސެޓްކުރުން ނިންމާ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.fuels_title` | What do you sell, and at what price? | ވިއްކަނީ ކޮންތެޔޮ، ކިހާ އަގެއްގައި؟ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.meter` | Meter reading now | މިހާރުގެ މީޓަރު ރީޑިންގް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.mode_one` | One person | އެއް މީހާ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.mode_one_hint` | One person sells. Close the day at night. | އެއް މީހަކު ވިއްކަނީ. ރޭގަނޑު ދުވަސް ބަންދުކުރޭ. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.mode_shifts` | Shifts | ޝިފްޓު | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.mode_shifts_hint` | Staff take turns. Each shift is closed with its cash and meters. | މުވައްޒަފުން ބަދަލުވެ މަސައްކަތްކުރޭ. ކޮންމެ ޝިފްޓެއް ނަގުދާއި މީޓަރާއެކު ބަންދުކުރޭ. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.mode_title` | How does your shed work? | ފިހާރަ ހިންގަނީ ކިހިނެއް؟ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.need_capacity` | Give each tank a name and how much it holds. | ކޮންމެ ޓޭންކަކަށް ނަމާއި ހިފާ މިންވަރު ލިޔޭ. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.need_fuel` | Choose at least one fuel. | މަދުވެގެން އެއް ތެލެއް ހޮވާ. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.need_nozzle` | Each tank needs at least one nozzle. | ކޮންމެ ޓޭންކަކަށް މަދުވެގެން އެއް ނޮޒަލް ބޭނުންވޭ. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.need_price` | Enter a price for each fuel. | ކޮންމެ ތެލަކަށް އަގެއް ލިޔޭ. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.need_tank` | Add a tank or drums for each fuel you sell. | ވިއްކާ ކޮންމެ ތެލަކަށް ޓޭންކެއް ނުވަތަ ފީފާ އިތުރުކުރޭ. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.next` | Next | ކުރިއަށް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.nozzle_count` | Number of nozzles | ނޮޒަލްގެ އަދަދު | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.nozzle_name` | Nozzle | ނޮޒަލް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.nozzles_hint` | How many nozzles draw from each tank, and each meter reading today. | ކޮންމެ ޓޭންކަކުން ތެޔޮ ނަގާ ނޮޒަލް ކިތައް، އަދި މިއަދުގެ މީޓަރު ރީޑިންގް. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.nozzles_title` | Nozzles | ނޮޒަލް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.price` | Price per litre (MVR) | ލީޓަރެއްގެ އަގު (ރ.) | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.printer` | Printer | ޕްރިންޓަރު | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.printer_80` | Receipt 80 mm | ރަސީދު 80 މ.މ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.printer_off` | No printer | ޕްރިންޓަރެއް ނެތް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.quotations` | Quotations and invoices | ކޯޓޭޝަން އަދި އިންވޮއިސް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.quotations_hint` | For councils, schools and companies. | ކައުންސިލް، ސްކޫލް އަދި ކުންފުނިތަކަށް. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.receipt` | Receipt at the till | ކައުންޓަރުގައި ރަސީދު | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.receipt_none` | None | ނެތް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.remove` | Remove | ފޮހެލާ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.reorder` | Order more at (litres) | މިހާ ލީޓަރަށް ދަށްވުމުން އޯޑަރުކުރޭ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.save` | Save changes | ބަދަލުތައް ސޭވްކުރޭ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.saved` | Shed settings saved | ފިހާރައިގެ ސެޓިންގްސް ސޭވްކުރެވިއްޖެ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.step` | Step {{n}} of {{total}} | {{total}} ގެ ތެރެއިން {{n}} ވަނަ ފިޔަވަޅު | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.storage_hint` | Add each tank, or the drums for a fuel. | ކޮންމެ ޓޭންކެއް، ނުވަތަ ތެލަކަށް ބޭނުންކުރާ ފީފާ އިތުރުކުރޭ. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.storage_title` | Where is the fuel kept? | ތެޔޮ ބަހައްޓަނީ ކޮންތާކު؟ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.subtitle` | Five quick steps. You can change everything later in Shed settings. | ފަސް ކުރު ފިޔަވަޅު. ފަހުން ފިހާރައިގެ ސެޓިންގްސްއިން ހުރިހާ އެއްޗެއް ބަދަލުކުރެވޭނެ. | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.tank` | Tank | ޓޭންކް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.tank_name` | Name | ނަން | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.till_limit` | Limit for customers added at the till (MVR) | ކައުންޓަރުން އިތުރުކުރާ ކަސްޓަމަރުންގެ ލިމިޓް (ރ.) | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.title` | Set up your shed | ފިހާރަ ސެޓްކުރޭ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.setup.variance` | Tank loss alert above (%) | ޓޭންކުގެ ގެއްލުން މިއަށްވުރެ ގިނަނަމަ އިންޒާރު (%) | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.tagline` | Fuel shed system | ތެޔޮ ފިހާރައިގެ ސިސްޓަމް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `fuel.tanks.after` | After this: {{litres}} L | މީގެ ފަހުން: {{litres}} ލީޓަރު | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.almost_empty` | Almost empty | ހުސްވާން ކައިރި | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.cost` | Cost (MVR) | ޚަރަދު (ރ.) | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.delivery` | Fuel arrived | ތެޔޮ އައީ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.delivery_hint` | The litres that went into the tank or drums. | ޓޭންކަށް ނުވަތަ ފީފާއަށް ލި ލީޓަރު. | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.delivery_row` | {{litres}} L arrived | {{litres}} ލީޓަރު އައި | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.delivery_saved` | Delivery saved | ތެޔޮ އައި ކަން ލިޔެވިއްޖެ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.difference` | difference {{litres}} L | ތަފާތު {{litres}} ލީޓަރު | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.dip` | Dip | ޑިޕް | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.dip_hint` | Measure with the dip stick. The stock becomes what you measured. | ޑިޕް ދަނޑިން މިނުގަނޭ. ތެޔޮ ހުރި މިންވަރަކީ މިނުނު އަދަދު. | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.dip_row` | Dip: {{litres}} L | ޑިޕް: {{litres}} ލީޓަރު | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.dip_saved` | Dip saved | ޑިޕް ލިޔެވިއްޖެ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.history` | Deliveries and dips | ތެޔޮ އައުމާއި ޑިޕް | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.litres_in` | Litres in | ލި ލީޓަރު | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.litres_measured` | Litres measured | މިނުނު ލީޓަރު | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.no_history` | Nothing yet. Record a dip to start the stock. | އަދި އެއްވެސް އެއްޗެއް ނެތް. ތެޔޮ ގުނަން ފެށުމަށް ޑިޕެއް ލިޔޭ. | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.not_measured` | Not measured yet: do a dip to start. | އަދި މިނެއް ނުނަގާ: ފެށުމަށް ޑިޕެއް ނަގާ. | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.note` | Note | ނޯޓް | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.now_book` | Now about {{litres}} L of {{capacity}} L | މިހާރު ގާތްގަނޑަކަށް {{capacity}} ލީޓަރުގެ ތެރެއިން {{litres}} ލީޓަރު | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.of_capacity` | {{pct}}% of {{capacity}} L | {{capacity}} ލީޓަރުގެ {{pct}}% | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.order_more` | Order more | އިތުރަށް އޯޑަރުކުރޭ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.subtitle` | What is in each tank, fuel arriving, and dips. | ކޮންމެ ޓޭންކެއްގައި ހުރި ތެޔޮ، ތެޔޮ އައުން އަދި ޑިޕް. | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.tanks.supplier` | Supplier | ސަޕްލަޔަރު | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.add_delivery` | Add delivery charge | ޑެލިވަރީ ޗާޖު އިތުރުކުރޭ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.amount_label` | Amount (MVR) | އަދަދު (ރ.) | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.by_amount` | Rufiyaa | ރުފިޔާ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.by_litres` | Litres | ލީޓަރު | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.customer` | Customer | ކަސްޓަމަރު | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.how_much` | How much? | ކިހާވަރެއް؟ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.litres_label` | Litres | ލީޓަރު | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.no_customers` | No credit customers yet. Ask the owner to add them. | އަދި ދަރަނި ކަސްޓަމަރުން ނެތް. ވެރިފަރާތަށް އިތުރުކުރުމަށް އެދޭ. | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.no_customers_owner` | No credit customers yet. Add them in Credit customers. | އަދި ދަރަނި ކަސްޓަމަރުން ނެތް. ދަރަނި ކަސްޓަމަރުންގެ ތެރެއިން އިތުރުކުރޭ. | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.nozzle` | Nozzle | ނޮޒަލް | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.paid_by` | Paid by | ފައިސާ ދައްކަނީ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.pick_customer` | Choose a customer | ކަސްޓަމަރަކު ހޮވާ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.sell` | Sell | ވިއްކާ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.sell_fuel` | Sell fuel | ތެޔޮ ވިއްކާ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.sold` | Sold {{litres}} L · {{total}} | {{litres}} ލީޓަރު ވިއްކައިފި · {{total}} | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.subtitle` | Sell at the pump and see the day’s sales. | ޕަމްޕުން ވިއްކައި ދުވަހުގެ ވިއްކުން ބަލާ. | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.today` | Today | މިއަދު | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.vehicle` | Boat or vehicle | ދޯނި ނުވަތަ ގާޑި | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.vehicle_hint` | Optional | ބޭނުންނަމަ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.void` | Cancel | ކެންސަލް | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.void_confirm` | Cancel this sale of {{total}}? It leaves the totals and the tank stock. | {{total}} ގެ މި ވިއްކުން ކެންސަލްކުރަންތަ؟ ޖުމްލައާއި ޓޭންކުގެ ތެޔޮން މި ވިއްކުން ނަގާލެވޭނެ. | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.voided` | cancelled | ކެންސަލްކުރެވިފަ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.voided_toast` | Sale cancelled | ވިއްކުން ކެންސަލްކުރެވިއްޖެ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `fuel.till.yesterday` | Yesterday | އިއްޔެ | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `gravity.accounts` | Gravity accounts | Gravity އެކައުންޓްތައް | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.accounts_subtitle` | Businesses using Gravity for quotations and invoices. | ކޯޓޭޝަނާއި އިންވޮއިސްއަށް Gravity ބޭނުންކުރާ ވިޔަފާރިތައް. | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.active_accounts` | Active Gravity accounts | ހިނގަމުންދާ Gravity އެކައުންޓް | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.add_logo` | Add logo | ލޯގޯ އިތުރުކުރޭ | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.add_payment_details` | Add payment details | ފައިސާ ދައްކާނެ ގޮތް އިތުރުކުރޭ | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.all_invoices` | Invoices | އިންވޮއިސްތައް | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.all_quotations_one` | {{count}} quotation | {{count}} ކޯޓޭޝަން | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.all_quotations_other` | {{count}} quotations | {{count}} ކޯޓޭޝަން | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.aside_1` | In English or Dhivehi | އިނގިރޭސި ނުވަތަ ދިވެހިން | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.aside_2` | Your logo, stamp, signature and bank details | ތިޔަ ލޯގޯ، ސްޓޭމްޕް، ސޮއި އަދި ބޭންކް މަޢުލޫމާތު | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.aside_3` | Turn an accepted quotation into an invoice in one tap | ގަބޫލުކުރި ކޯޓޭޝަން އެއް ފިތުމުން އިންވޮއިސްއަކަށް | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.aside_4` | Track who has paid and what is overdue | ފައިސާ ދެއްކި މީހުންނާއި ލަސްވެފައިވާ ފައިސާ ބަލާ | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.aside_title` | Look professional from day one. Quotations and invoices in minutes. | ފުރަތަމަ ދުވަހުން ފެށިގެން ޕްރޮފެޝަނަލް. މިނެޓުކޮޅެއްގައި ކޯޓޭޝަނާއި އިންވޮއިސް. | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.awaiting_reply` | Quotations awaiting reply | ޖަވާބަށް އިންތިޒާރުކުރާ ކޯޓޭޝަން | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.blocked_body_delete` | Your {{plan}} free trial ended on {{date}}. Pay for a plan below to keep using Gravity and keep your data. | ތިޔަ {{plan}} ހިލޭ ޓްރަޔަލް {{date}} ގައި ނިމުނީ. ގްރެވިޓީ ބޭނުންކުރަމުން ގެންދިއުމަށާއި ޑޭޓާ ރައްކާކުރުމަށް ތިރީގައިވާ ޕްލޭނަކަށް ފައިސާ ދައްކަވާ. | needs_review | Gravity: unpaid trial ended (will be deleted). |
| `gravity.business_name` | Your name or business name | ތިޔަ ނަން ނުވަތަ ވިޔަފާރީގެ ނަން | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.business_name_hint` | Printed at the top of your quotations and invoices. Freelancers can use their own name. | ތިޔަ ކޯޓޭޝަނާއި އިންވޮއިސްގެ މަތީގައި ޕްރިންޓްވާނެ. ފްރީލާންސަރުންނަށް އަމިއްލަ ނަން ބޭނުން ކުރެވޭނެ. | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.console` | Gravity console | Gravity ކޮންސޯލް | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.create_account` | Create account | އެކައުންޓް ހައްދަވާ | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.delete_after` | Delete unpaid trials after (hours) | ފައިސާ ނުދައްކާ ޓްރަޔަލް ޑިލީޓްކުރާނީ (ގަޑިއިރު) | needs_review | Gravity: sign-ups and unpaid-trial deletion. |
| `gravity.delete_after_hint` | When a free trial ends without payment, the owner is emailed, and the account and all its data are deleted after this many hours. 0 = never delete. A payment waiting for review, or an account you activate, is never deleted. | ހިލޭ ޓްރަޔަލް ފައިސާ ނުދައްކާ ނިމުނީމާ، ވެރިފަރާތަށް އީމެއިލް ކުރެވި، މި ގަޑިއިރު ފަހުން އެކައުންޓާއި ހުރިހާ ޑޭޓާއެއް ޑިލީޓް ކުރެވޭނެ. 0 = ނުފޮހެވޭ. ބަލަން ހުރި ޕޭމަންޓެއް ނުވަތަ ތިޔަ އެކްޓިވް ކުރާ އެކައުންޓެއް ނުފޮހެވޭ. | needs_review | Gravity: sign-ups and unpaid-trial deletion. |
| `gravity.delete_warning` | If you do not pay by {{date}}, your account and all its data will be deleted permanently. | {{date}} ގެ ކުރިން ފައިސާ ނުދައްކައިފިނަމަ، ތިޔަ އެކައުންޓާއި ހުރިހާ ޑޭޓާއެއް ދާއިމީކޮށް ޑިލީޓް ކުރެވޭނެ. | needs_review | Gravity: sign-ups and unpaid-trial deletion. |
| `gravity.deletes_at` | Will be deleted {{date}} | ޑިލީޓް ކުރެވޭނީ {{date}} | needs_review | Gravity: sign-ups and unpaid-trial deletion. |
| `gravity.finish_setup` | Add your logo and payment details so they print on your documents | ތިޔަ ލޯގޯ އަދި ފައިސާ ދައްކާނެ ގޮތް އިތުރުކުރައްވާ، ޑޮކިއުމަންޓުތަކުގައި ޕްރިންޓްވާނެ | needs_review | New: Gravity home (phone). |
| `gravity.get_app` | Get the Android app | އެންޑްރޮއިޑް އެޕް ލިބިގަންނަވާ | needs_review | Sign-in page: download the phone app. |
| `gravity.get_app_hint` | For Android phones. Sign in once and stay signed in. | އެންޑްރޮއިޑް ފޯނުތަކަށް. އެއްފަހަރު ސައިން އިން ކުރެއްވުމުން ސައިން އިން ވެފައި ހުންނާނެ. | needs_review | Sign-in page: download the phone app. |
| `gravity.home_subtitle` | Your quotations and invoices at a glance. | ތިޔަ ކޯޓޭޝަނާއި އިންވޮއިސް އެއް ނަޒަރަކުން. | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.home_title` | Hello, {{name}} | ހަލޯ، {{name}} | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.monthly_price` | Monthly price (MVR) | މަހު އަގު (MVR) | needs_review | New: Gravity one plan and trial. |
| `gravity.nav_plan` | Plan & trial | ޕްލޭން އަދި ޓްރަޔަލް | needs_review | New: Gravity one plan and trial. |
| `gravity.nav_signups` | Sign-ups | ސައިން އަޕްތައް | needs_review | Gravity: sign-ups and unpaid-trial deletion. |
| `gravity.new_account` | New Gravity account | އައު Gravity އެކައުންޓް | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.no_account` | New to Gravity? | Gravity އަށް އަލެއްތަ؟ | needs_review | New: Gravity sign-in footer. |
| `gravity.no_invoices` | No invoices yet | އަދި އިންވޮއިސެއް ނެތް | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.no_quotations` | No quotations yet | އަދި ކޯޓޭޝަނެއް ނެތް | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.nobody_owes` | Nobody owes you | އެއްވެސް ފަރާތަކުން ފައިސާ ދައްކަން ނުޖެހޭ | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.nobody_owes_body` | Issued invoices that are not fully paid show here, by customer. | ފުރިހަމައަށް ނުދައްކާ ނެރެފައިވާ އިންވޮއިސްތައް ކަސްޓަމަރުން ވަކިން މިތާ ފެންނާނެ. | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.nothing_yet` | Your quotations and invoices will show here. | ތިޔަ ކޯޓޭޝަނާއި އިންވޮއިސްތައް މިތާ ފެންނާނެ. | needs_review | New: Gravity home (phone). |
| `gravity.oldest_due` | oldest due {{date}} | އެންމެ ކުރީ ތާރީޚު {{date}} | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.overdue` | Overdue | ލަސްވެފައި | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.overdue_amount` | {{amount}} overdue | {{amount}} ލަސްވެފައި | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.owed_to_you` | Owed to you | ތިޔަބޭފުޅާއަށް ލިބެންޖެހޭ | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.payments` | Gravity payments | Gravity ފައިސާ ދެއްކުންތައް | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.plan_accounts_one` | {{count}} account on this plan | {{count}} އެކައުންޓް މި ޕްލޭނުގައި | needs_review | New: Gravity one plan and trial. |
| `gravity.plan_accounts_other` | {{count}} accounts on this plan | {{count}} އެކައުންޓް މި ޕްލޭނުގައި | needs_review | New: Gravity one plan and trial. |
| `gravity.plan_subtitle` | One plan for everyone. After the free trial, accounts pay this price every month. | އެންމެންނަށް އެއް ޕްލޭން. ހިލޭ ޓްރަޔަލް ނިމުމުން، ކޮންމެ މަހަކު މި އަގު ދައްކަންވާނެ. | needs_review | New: Gravity one plan and trial. |
| `gravity.plan_title` | Gravity plan | Gravity ޕްލޭން | needs_review | New: Gravity one plan and trial. |
| `gravity.plans` | Gravity plans | Gravity ޕްލޭންތައް | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.quotes_waiting_one` | {{count}} quotation waiting for a reply | {{count}} ކޯޓޭޝަނެއް ޖަވާބަށް އިންތިޒާރުކުރަނީ | needs_review | New: Gravity home (phone). |
| `gravity.quotes_waiting_other` | {{count}} quotations waiting for a reply | {{count}} ކޯޓޭޝަން ޖަވާބަށް އިންތިޒާރުކުރަނީ | needs_review | New: Gravity home (phone). |
| `gravity.recent` | Latest | އެންމެ ފަހުގެ | needs_review | New: Gravity home (phone). |
| `gravity.register_subtitle` | For entrepreneurs, freelancers and small businesses: quotations and invoices in English or Dhivehi. | ވިޔަފާރިވެރިން، ފްރީލާންސަރުން އަދި ކުދި ވިޔަފާރިތަކަށް: އިނގިރޭސި ނުވަތަ ދިވެހިން ކޯޓޭޝަނާއި އިންވޮއިސް. | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.register_title` | Create your Gravity account | ތިޔަ Gravity އެކައުންޓް ހައްދަވާ | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.see_all` | See all | ހުރިހާ އެއްޗެއް | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.setup_body` | Add your logo and how customers can pay you. They print on every quotation and invoice. Stamp and signature are optional. | ތިޔަ ލޯގޯ އަދި ފައިސާ ދައްކާނެ ގޮތް އިތުރުކުރައްވާ. ހުރިހާ ކޯޓޭޝަނާއި އިންވޮއިސްގައި ޕްރިންޓްވާނެ. ސްޓޭމްޕާއި ސޮއި އިޚްތިޔާރީ. | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.setup_title` | Finish your documents' look | ތިޔަ ޑޮކިއުމަންޓްތައް ފުރިހަމަކުރައްވާ | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.signed_up` | Signed up | ސައިން އަޕް ކުރި | needs_review | Gravity: sign-ups and unpaid-trial deletion. |
| `gravity.signup_contact` | Contact | ގުޅޭނެ | needs_review | Gravity: sign-ups and unpaid-trial deletion. |
| `gravity.signup_link` | Customers sign up at | ކަސްޓަމަރުން ސައިން އަޕް ކުރާނީ | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.signup_plan` | Gravity sign-up plan | Gravity ސައިން އަޕް ޕްލޭން | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.signup_plan_hint` | New Gravity accounts start on this plan. | އައު Gravity އެކައުންޓްތައް ފަށާނީ މި ޕްލޭނުން. | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.signup_state_active` | Active | އެކްޓިވް | needs_review | Gravity: sign-ups and unpaid-trial deletion. |
| `gravity.signup_state_deleted` | Deleted | ޑިލީޓްކުރެވިފައި | needs_review | Gravity: sign-ups and unpaid-trial deletion. |
| `gravity.signup_state_paid` | Paid | ދައްކާފައި | needs_review | Gravity: sign-ups and unpaid-trial deletion. |
| `gravity.signup_state_payment_review` | Payment to review | ބަލަން ޖެހޭ ޕޭމަންޓެއް | needs_review | Gravity: sign-ups and unpaid-trial deletion. |
| `gravity.signup_state_trial` | On free trial | ހިލޭ ޓްރަޔަލްގައި | needs_review | Gravity: sign-ups and unpaid-trial deletion. |
| `gravity.signup_state_trial_ended` | Trial ended, not paid | ޓްރަޔަލް ނިމިއްޖެ، ފައިސާ ނުދައްކާ | needs_review | Gravity: sign-ups and unpaid-trial deletion. |
| `gravity.signups_empty` | No sign-ups yet. | އަދި ސައިން އަޕެއް ނެތް. | needs_review | Gravity: sign-ups and unpaid-trial deletion. |
| `gravity.signups_search` | Search name, email or phone | ނަން، އީމެއިލް ނުވަތަ ފޯނު ހޯދާ | needs_review | Gravity: sign-ups and unpaid-trial deletion. |
| `gravity.signups_subtitle` | Everyone who signed up for Gravity. They start at once, no approval needed. Their details stay here even after an unpaid trial is deleted. | ގްރެވިޓީއަށް ސައިން އަޕް ކުރި ހުރިހާ ބަޔަކު. އެޕްރޫވަލެއް ނެތި ވަގުތުން ފަށާނެ. ފައިސާ ނުދައްކާ ޓްރަޔަލް ޑިލީޓް ކުރުމަށްފަހުވެސް މަޢުލޫމާތު މިތާ ހުންނާނެ. | needs_review | Gravity: sign-ups and unpaid-trial deletion. |
| `gravity.signups_title` | Gravity sign-ups | ގްރެވިޓީ ސައިން އަޕްތައް | needs_review | Gravity: sign-ups and unpaid-trial deletion. |
| `gravity.tagline` | Quotations & invoices | ކޯޓޭޝަން އަދި އިންވޮއިސް | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.trial_ends_at` | Trial ends {{date}} | ޓްރަޔަލް ނިމޭނީ {{date}} | needs_review | Gravity: sign-ups and unpaid-trial deletion. |
| `gravity.trial_hint` | 0 = no free trial. A new trial length applies to accounts created from now on. | 0 = ހިލޭ ޓްރަޔަލެއް ނެތް. އައު ޓްރަޔަލް މުއްދަތު ހިނގާނީ މިހިން ފެށިގެން ހަދާ އެކައުންޓްތަކަށް. | needs_review | New: Gravity one plan and trial. |
| `gravity.trial_length` | Free trial | ހިލޭ ޓްރަޔަލް | needs_review | New: Gravity one plan and trial. |
| `gravity.trial_unit` | Unit | ވަގުތު | needs_review | New: Gravity one plan and trial. |
| `gravity.unit_days` | Days | ދުވަސް | needs_review | New: Gravity one plan and trial. |
| `gravity.unit_hours` | Hours | ގަޑިއިރު | needs_review | New: Gravity one plan and trial. |
| `gravity.unit_minutes` | Minutes | މިނެޓް | needs_review | New: Gravity one plan and trial. |
| `gravity.unpaid_invoices_one` | {{count}} unpaid invoice | {{count}} ނުދައްކާ އިންވޮއިސް | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.unpaid_invoices_other` | {{count}} unpaid invoices | {{count}} ނުދައްކާ އިންވޮއިސް | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.who_owes` | Who owes you | ފައިސާ ދައްކަންޖެހޭ ފަރާތްތައް | needs_review | New: Gravity (quotation & invoice generator). |
| `gravity.who_owes_total` | {{amount}} unpaid on issued invoices | ނެރެފައިވާ އިންވޮއިސްތަކުން {{amount}} ނުދައްކާ | needs_review | New: Gravity (quotation & invoice generator). |
| `gst.input_tax` | GST in this bill (input tax) | މި ބިލުގައިވާ ޖީއެސްޓީ (އިންޕުޓް ޓެކްސް) | needs_review | Refunds, GST report and import add-ons. |
| `gst.input_tax_hint` | Only the GST shown on the supplier's tax invoice. Exempt bills (for example electricity, water and most utilities) have no GST to claim. | ސަޕްލަޔަރުގެ ޓެކްސް އިންވޮއިހުގައި ފެންނަ ޖީއެސްޓީ އެކަނި. އިސްތިސްނާ ބިލުތަކުގައި (މިސާލަކަށް ކަރަންޓު، ފެން އަދި ގިނަ ޔުޓިލިޓީ) ކްލެއިމްކުރާނެ ޖީއެސްޓީއެއް ނެތް. | needs_review | Refunds, GST report and import add-ons. |
| `gst.print.by_type` | Sales this period (before GST): standard-rated {{standard}} · zero-rated {{zero}} · exempt {{exempt}} | މި މުއްދަތުގެ ވިއްކުން (ޖީއެސްޓީގެ ކުރިން): އާންމު ރޭޓް {{standard}} · ޒީރޯ ރޭޓް {{zero}} · އިސްތިސްނާ {{exempt}} | needs_review | GST types, TINs and credit notes. |
| `gst.print.checked_by` | Checked by accountant (name, signature, date) | އެކައުންޓެންޓް ބެލީ (ނަން، ސޮއި، ތާރީޚު) | needs_review | GST return print worksheet. |
| `gst.print.form` | Return | ރިޓާން | needs_review | GST return print worksheet. |
| `gst.print.form_value` | MIRA 205 / 206 | MIRA 205 / 206 | needs_review | GST return print worksheet. |
| `gst.print.input_title` | 2. Input tax (bills with GST) | 2. އިންޕުޓް ޓެކްސް (ޖީއެސްޓީ ހިމެނޭ ބިލުތައް) | needs_review | GST return print worksheet. |
| `gst.print.input_total` | Total input tax | ޖުމްލަ އިންޕުޓް ޓެކްސް | needs_review | GST return print worksheet. |
| `gst.print.output_title` | 1. Output tax (sales) | 1. އައުޓްޕުޓް ޓެކްސް (ވިއްކުން) | needs_review | GST return print worksheet. |
| `gst.print.output_total` | Total output tax | ޖުމްލަ އައުޓްޕުޓް ޓެކްސް | needs_review | GST return print worksheet. |
| `gst.print.payable` | 3. GST to pay | 3. ދައްކަންޖެހޭ ޖީއެސްޓީ | needs_review | GST return print worksheet. |
| `gst.print.payable_formula` | Output tax {{output}} − input tax {{input}} | އައުޓްޕުޓް ޓެކްސް {{output}} − އިންޕުޓް ޓެކްސް {{input}} | needs_review | GST return print worksheet. |
| `gst.print.prepared_by` | Prepared by (name, signature, date) | ތައްޔާރުކުރީ (ނަން، ސޮއި، ތާރީޚު) | needs_review | GST return print worksheet. |
| `gst.print.refundable` | 3. GST to claim back | 3. އަނބުރާ ލިބެންޖެހޭ ޖީއެސްޓީ | needs_review | GST return print worksheet. |
| `gst.print.standard_rate` | Standard GST rate | އާންމު ޖީއެސްޓީ ރޭޓް | needs_review | GST return print worksheet. |
| `gst.print.tin` | Taxpayer number (TIN) | ޓެކްސް ދައްކާ ފަރާތުގެ ނަންބަރު (TIN) | needs_review | GST return print worksheet. |
| `gst.supplier_tin` | Supplier's TIN | ސަޕްލަޔަރުގެ TIN | needs_review | GST types, TINs and credit notes. |
| `hub.active` | Active | ހިނގަމުންދާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.add_line` | Add line | ލައިނެއް އިތުރުކުރޭ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.add_task` | Add | އިތުރުކުރޭ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.add_task_placeholder` | Add a task and press Enter | ކަމެއް ލިޔެ Enter ފިތާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.add_update` | Write an update… | އަޕްޑޭޓެއް ލިޔޭ… | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.all` | All | ހުރިހާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.all_tasks` | Everyone's tasks | ހުރިހާ ކަންތައްތައް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.amount` | Amount | އަދަދު | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.amount_due` | Amount due | ދައްކަންޖެހޭ ފައިސާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.assigned_to` | Assigned to | ހަވާލުކުރެވިފައިވާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.balance` | Balance | ބާކީ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.categories.design` | Design | ޑިޒައިން | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.categories.hardware` | Hardware | ހާޑްވެއަރ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.categories.it_support` | IT support | އައިޓީ ސަޕޯޓް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.categories.marketing` | Marketing | މާކެޓިންގ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.categories.other` | Other | އެހެނިހެން | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.categories.pos` | POS | ޕީއޯއެސް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.categories.software` | Software | ސޮފްޓްވެއަރ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.categories.websites` | Websites | ވެބްސައިޓް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.category` | Category | ބާވަތް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.channel` | Came in by | ކޮންގޮތަކުން | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.channels.email` | Email | އީމެއިލް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.channels.other` | Other | އެހެނިހެން | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.channels.phone` | Phone | ފޯނު | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.channels.social` | Social media | ސޯޝަލް މީޑިއާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.channels.visit` | Visit | ޒިޔާރަތް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.choose_client` | Choose a client | ކްލައިންޓެއް ޚިޔާރުކުރޭ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.client` | Client | ކްލައިންޓް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.client_kind` | Type | ބާވަތް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.client_kinds.company` | Company | ކުންފުނި | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.client_kinds.government` | Government / council | ސަރުކާރު / ކައުންސިލް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.client_kinds.person` | Person | ފަރުދެއް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.clients` | Clients | ކްލައިންޓުން | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.clients_subtitle` | Everyone we work for: POS customers, website clients and more. | އަޅުގަނޑުމެން މަސައްކަތްކޮށްދޭ ހުރިހާ ފަރާތެއް: ޕީއޯއެސް، ވެބްސައިޓް އަދި އެހެނިހެން. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.company` | Company | ކުންފުނި | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.convert_to_client` | Make client | ކްލައިންޓަކަށް ހަދާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.convert_to_invoice` | Make invoice | އިންވޮއިސްއަކަށް ހަދާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.converted_to_invoice` | Invoice created from the quotation | ކޯޓޭޝަނުން އިންވޮއިސް ހެދިއްޖެ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.delete_client` | Delete client? | ކްލައިންޓް ފުހެލަންތޯ؟ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.delete_client_body` | Clients with quotations or invoices can't be deleted. | ކޯޓޭޝަން ނުވަތަ އިންވޮއިސް ހުރި ކްލައިންޓުން ފުހެލެވޭކަށް ނެތް. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.description` | Description | ތަފްޞީލް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.discount` | Discount | ޑިސްކައުންޓް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.doc_statuses.accepted` | Accepted | ގަބޫލުކުރި | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.doc_statuses.converted` | Invoiced | އިންވޮއިސް ކުރެވިއްޖެ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.doc_statuses.draft` | Draft | ޑްރާފްޓް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.doc_statuses.issued` | Issued | ނެރިއްޖެ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.doc_statuses.partially_paid` | Part paid | ބައެއް ދައްކާފައި | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.doc_statuses.rejected` | Rejected | ރިޖެކްޓްކުރި | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.doc_statuses.sent` | Sent | ފޮނުވިއްޖެ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.doc_statuses.void` | Void | ބާޠިލް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.due` | Due | ނިންމަންޖެހޭ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.due_date` | Due date | ނިންމަންޖެހޭ ތާރީޚު | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.follow_up` | Follow up | ފޮލޯއަޕް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.follow_ups_today` | Follow-ups due | ފޮލޯއަޕް ކުރަންޖެހޭ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.inactive` | Inactive | ހުއްޓާލާފައި | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.interest` | Interested in | ޝައުޤުވެރިވާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.interest_details` | What they need | ބޭނުންވާ ކަންތައް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.interested_in` | Interested in | ޝައުޤުވެރިވާ ޚިދުމަތް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.internal` | Internal | އެތެރޭގެ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.invoice` | Invoice | އިންވޮއިސް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.invoices` | Invoices | އިންވޮއިސްތައް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.invoices_subtitle` | What clients owe OceanX, and payments received. | ކްލައިންޓުން OceanX އަށް ދައްކަންޖެހޭ ފައިސާ، އަދި ލިބުނު ފައިސާ. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.issue` | Issue invoice | އިންވޮއިސް ނެރޭ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.items` | Items | އައިޓަމްތައް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.lead_converted` | Lead is now a client | ލީޑް މިހާރު ކްލައިންޓެއް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.lead_is_client` | This lead is already a client. | މި ލީޑަކީ މިހާރުވެސް ކްލައިންޓެއް. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.lead_statuses.contacted` | Contacted | ގުޅިއްޖެ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.lead_statuses.demo` | Demo | ޑެމޯ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.lead_statuses.lost` | Lost | ގެއްލުނު | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.lead_statuses.new` | New | އައު | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.lead_statuses.proposal` | Proposal sent | ޕްރޮޕޯސަލް ފޮނުވިއްޖެ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.lead_statuses.won` | Won | ލިބުނު | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.lead_tabs.all` | All | ހުރިހާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.lead_tabs.lost` | Lost | ގެއްލުނު | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.lead_tabs.open` | Open | ހުޅުވާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.lead_tabs.won` | Won | ލިބުނު | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.leads` | Leads | ލީޑްސް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.leads_subtitle` | People interested in our services, from social media, calls and walk-ins. | ސޯޝަލް މީޑިއާ، ފޯނު ކޯލް އަދި ސީދާ އަންނަ، ޚިދުމަތަށް ޝައުޤުވެރިވާ މީހުން. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.mark_accepted` | Accepted | ގަބޫލުކުރި | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.mark_rejected` | Rejected | ރިޖެކްޓްކުރި | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.mark_sent` | Mark sent | ފޮނުވިކަމަށް ބަލާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.method` | Method | ގޮތް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.methods.bank_transfer` | Bank transfer | ބޭންކް ޓްރާންސްފަރ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.methods.card` | Card | ކާޑު | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.methods.cash` | Cash | ފައިސާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.methods.cheque` | Cheque | ޗެކް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.methods.other` | Other | އެހެނިހެން | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.my_tasks` | My tasks | އަހަރެންގެ ކަންތައް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.nav.back_main_office` | Main office | މައި އޮފީސް | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.nav.clients` | Clients | ކްލައިންޓުން | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.nav.group_company` | Company | ކުންފުނި | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.nav.group_pos_console` | POS console | ޕީއޯއެސް ކޮންސޯލް | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.nav.group_projects` | Projects | ޕްރޮޖެކްޓްތައް | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.nav.group_sales` | Sales | ސޭލްސް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.nav.group_work` | Work | މަސައްކަތް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.nav.invoices` | Invoices | އިންވޮއިސްތައް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.nav.leads` | Leads | ލީޑްސް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.nav.overview` | Main office | މައި އޮފީސް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.nav.project_home` | Project overview | ޕްރޮޖެކްޓްގެ ޚުލާޞާ | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.nav.projects` | Jobs | ޖޮބްތައް | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.nav.quotes` | Quotations | ކޯޓޭޝަންތައް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.nav.services` | Services | ޚިދުމަތްތައް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.nav.tasks` | Tasks | ކުރަންޖެހޭ ކަންތައް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.nav.team` | Team | ޓީމް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.nav.tickets` | Support tickets | ސަޕޯޓް ޓިކެޓް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.new_client` | New client | އައު ކްލައިންޓް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.new_invoice` | New invoice | އައު އިންވޮއިސް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.new_lead` | New lead | އައު ލީޑް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.new_project` | New job | އައު ޖޮބް | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.new_quote` | New quotation | އައު ކޯޓޭޝަން | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.new_service` | New service | އައު ޚިދުމަތް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.new_ticket` | New ticket | އައު ޓިކެޓް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.next_follow_up` | Next follow-up | ދެން ފޮލޯއަޕް ކުރާ ދުވަސް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.no_client` | No client (internal) | ކްލައިންޓެއް ނޫން (އެތެރޭގެ) | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.no_clients` | No clients yet | އަދި ކްލައިންޓެއް ނެތް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.no_clients_body` | Add a client, or turn a lead into one. | ކްލައިންޓެއް އިތުރުކުރޭ، ނުވަތަ ލީޑެއް ކްލައިންޓަކަށް ހަދާ. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.no_documents` | Nothing here yet | އަދި އެއްވެސް އެއްޗެއް ނެތް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.no_documents_body` | Create one for a client. Prices come from your services list. | ކްލައިންޓަކަށް ހަދާ. އަގުތައް ލިބޭނީ ޚިދުމަތްތަކުގެ ލިސްޓުން. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.no_leads` | No leads yet | އަދި ލީޑެއް ނެތް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.no_leads_body` | Add everyone who asks about our services so nobody is forgotten. | ޚިދުމަތާ ބެހޭގޮތުން ސުވާލުކުރާ ކޮންމެ މީހަކު ހިމަނާ، އެއްވެސް މީހަކު ހަނދާން ނައްތާނުލެވޭނެ. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.no_projects` | No jobs | ޖޮބެއް ނެތް | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.no_projects_body` | Create a job for each piece of client work and break it into tasks. | ކްލައިންޓަކަށް ކުރާ ކޮންމެ މަސައްކަތަކަށް ޖޮބެއް ހަދައި، ކަންތައްތަކަށް ބަހާލާ. | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.no_service` | No service | ޚިދުމަތެއް ނޫން | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.no_services` | No services yet | އަދި ޚިދުމަތެއް ނެތް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.no_services_body` | Add what you offer: POS setup, websites, design, marketing, hardware and more. | ދެއްވާ ޚިދުމަތްތައް އިތުރުކުރޭ: ޕީއޯއެސް، ވެބްސައިޓް، ޑިޒައިން، މާކެޓިންގ، ހާޑްވެއަރ އަދި އެހެނިހެން. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.no_tasks` | No open tasks. | ނުނިމޭ ކަމެއް ނެތް. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.no_tickets` | No tickets | ޓިކެޓެއް ނެތް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.no_tickets_body` | Log calls, messages and visits from customers who need help. | އެހީއަށް ގުޅާ ކަސްޓަމަރުންގެ ގުޅުންތަކާއި މެސެޖުތައް ލިޔެލާ. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.nothing_due` | Nothing due today. | މިއަދު ކުރަންޖެހޭ އެއްވެސް ކަމެއް ނެތް. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.number` | Number | ނަންބަރު | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.open_projects` | Open jobs | ހުޅުވާ ޖޮބް | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.open_tickets` | Open tickets | ހުޅުވާ ޓިކެޓް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.opened` | Opened | ހުޅުވި | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.overview_subtitle` | Everything OceanX does, in one place: sales, work, support and the POS. | OceanX ގެ ހުރިހާ މަސައްކަތެއް އެއް ތަނެއްގައި: ސޭލްސް، މަސައްކަތް، ސަޕޯޓް އަދި ޕީއޯއެސް. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.overview_title` | Welcome, {{name}} | މަރުޙަބާ، {{name}} | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.payment_recorded` | Payment recorded | ފައިސާ ލިޔެވިއްޖެ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.payments` | Payments | ފައިސާ ދެއްކުންތައް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.pos_business` | POS business | ޕީއޯއެސް ވިޔަފާރި | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.pos_business_hint` | Link if this client uses OceanX POS. | މި ކްލައިންޓް OceanX POS ބޭނުންކުރާނަމަ ގުޅާލާ. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.post_update` | Post | ފޮނުވާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.price` | Price | އަގު | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.print_pdf` | Print / PDF | ޕްރިންޓް / PDF | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.priorities.high` | High | މަތި | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.priorities.low` | Low | ދަށް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.priorities.normal` | Normal | އާދައިގެ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.priorities.urgent` | Urgent | އަވަސް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.priority` | Priority | މުހިންމުކަން | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.project` | Job | ޖޮބް | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.project_statuses.cancelled` | Cancelled | ކެންސަލް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.project_statuses.done` | Done | ނިމިފައި | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.project_statuses.in_progress` | In progress | ހިނގަމުންދާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.project_statuses.planned` | Planned | ރާވާފައި | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.project_statuses.review` | In review | ރިވިއު ކުރަނީ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.project_tabs.active` | In progress | ހިނގަމުންދާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.project_tabs.all` | All | ހުރިހާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.project_tabs.done` | Done | ނިމިފައި | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.project_title` | Job name | ޖޮބްގެ ނަން | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.projects` | Jobs | ޖޮބްތައް | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.projects_subtitle` | Work we are delivering for clients: installs, websites, designs and campaigns. | ކްލައިންޓުންނަށް ކޮށްދޭ މަސައްކަތް: އިންސްޓޯލޭޝަން، ވެބްސައިޓް، ޑިޒައިން އަދި ކެމްޕެއިން. | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.qty` | Qty | އަދަދު | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.quote` | Quotation | ކޯޓޭޝަން | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.quotes` | Quotations | ކޯޓޭޝަންތައް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.quotes_subtitle` | Price offers we send to clients. | ކްލައިންޓުންނަށް ފޮނުވާ އަގު ހުށަހެޅުންތައް. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.record_payment` | Record payment | ފައިސާ ލިބުނުކަން ލިޔޭ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.reference` | Reference | ރެފަރެންސް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.search_clients` | Search clients | ކްލައިންޓުން ހޯދާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.search_leads` | Search name, company, phone or email | ނަން، ކުންފުނި، ފޯނު ނުވަތަ އީމެއިލް ހޯދާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.search_tickets` | Search tickets | ޓިކެޓް ހޯދާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.service` | Service | ޚިދުމަތް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.services` | Services | ޚިދުމަތްތައް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.services_subtitle` | What OceanX sells, with standard prices for quotations. | OceanX ވިއްކާ ޚިދުމަތްތަކާއި، ކޯޓޭޝަނަށް ބޭނުންކުރާ އަގުތައް. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.settings.company_hint` | Printed on OceanX quotations and invoices. Bank details below are printed too. | OceanX ގެ ކޯޓޭޝަނާއި އިންވޮއިސްގައި ޕްރިންޓްވާނެ. ތިރީގައިވާ ބޭންކް މަޢުލޫމާތުވެސް ޕްރިންޓްވާނެ. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.settings.company_section` | OceanX company details | OceanX ކުންފުނީގެ މަޢުލޫމާތު | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.settings.terms` | Default terms | ޑިފޯލްޓް ޝަރުތުތައް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.settings.terms_hint` | Added to new quotations and invoices. | އައު ކޯޓޭޝަނާއި އިންވޮއިސްއަށް އެކުލެވޭނެ. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.source` | Source | ކޮންތާކުން | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.sources.email` | Email | އީމެއިލް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.sources.other` | Other | އެހެނިހެން | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.sources.phone` | Phone call | ފޯނު ކޯލް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.sources.referral` | Referral | ރިފަރަލް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.sources.walk_in` | Walk-in | ސީދާ އައި | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.sources.website` | Website | ވެބްސައިޓް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.start_date` | Start date | ފަށާ ތާރީޚު | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.stat_clients` | Clients | ކްލައިންޓުން | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.stat_due` | Money owed to us | އަޅުގަނޑުމެންނަށް ލިބެންޖެހޭ ފައިސާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.stat_follow_ups_one` | {{count}} follow-up due | {{count}} ފޮލޯއަޕް ކުރަން ޖެހޭ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.stat_follow_ups_other` | {{count}} follow-ups due | {{count}} ފޮލޯއަޕް ކުރަން ޖެހޭ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.stat_leads` | Open leads | ހުޅުވާ ލީޑްސް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.stat_my_tasks` | My open tasks | އަހަރެންގެ ނުނިމޭ ކަންތައް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.stat_pos` | Active POS businesses | ހިނގަމުންދާ ޕީއޯއެސް ވިޔަފާރި | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.stat_pos_pending_one` | {{count}} payment to check | {{count}} ފައިސާ ޗެކްކުރަން | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.stat_pos_pending_other` | {{count}} payments to check | {{count}} ފައިސާ ޗެކްކުރަން | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.stat_projects` | Active jobs | ހިނގަމުންދާ ޖޮބް | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.stat_received` | Received this month | މި މަހު ލިބުނު | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.stat_team_tasks_one` | {{count}} open for the team | ޓީމަށް {{count}} ކަންތައް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.stat_team_tasks_other` | {{count}} open for the team | ޓީމަށް {{count}} ކަންތައް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.stat_tickets` | Open tickets | ހުޅުވާ ޓިކެޓް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.stat_unpaid_invoices_one` | {{count}} unpaid invoice | {{count}} ނުދައްކާ އިންވޮއިސް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.stat_unpaid_invoices_other` | {{count}} unpaid invoices | {{count}} ނުދައްކާ އިންވޮއިސް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.stat_urgent_one` | {{count}} urgent | {{count}} އަވަސް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.stat_urgent_other` | {{count}} urgent | {{count}} އަވަސް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.subject` | Subject | މައުޟޫޢު | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.subtotal` | Subtotal | ސަބް ޓޯޓަލް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.tasks` | Tasks | ކުރަންޖެހޭ ކަންތައް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.tasks_subtitle` | Your to-do list and the team's. | ތިބާގެ އަދި ޓީމުގެ ކުރަންޖެހޭ ކަންތައް. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.tax_number` | Tax number (TIN) | ޓެކްސް ނަންބަރު (TIN) | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.ticket` | Ticket | ޓިކެޓް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.ticket_statuses.closed` | Closed | ބަންދު | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.ticket_statuses.in_progress` | Working on it | މަސައްކަތްކުރަމުން | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.ticket_statuses.open` | Open | ހުޅުވާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.ticket_statuses.resolved` | Resolved | ހައްލުކުރެވިއްޖެ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.ticket_statuses.waiting` | Waiting on customer | ކަސްޓަމަރަށް އިންތިޒާރުކުރަނީ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.ticket_tabs.all` | All | ހުރިހާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.ticket_tabs.open_all` | Open | ހުޅުވާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.ticket_tabs.resolved` | Resolved | ހައްލުކުރެވިފައި | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.tickets` | Support tickets | ސަޕޯޓް ޓިކެޓް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.tickets_subtitle` | Customer problems and requests, until they are solved. | ކަސްޓަމަރުންގެ މައްސަލަތަކާއި އެދުންތައް، ހައްލުވާންދެން. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.tip_add_services` | Tip: add your services first to fill prices in one tap. | ޓިޕް: އެއް ފިތުމުން އަގު ލިބޭނެގޮތަށް ފުރަތަމަ ޚިދުމަތްތައް އިތުރުކުރޭ. | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.total` | Total | ޖުމްލަ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.unassigned` | Unassigned | ހަވާލުނުކުރެވޭ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.unit` | Unit | ޔުނިޓް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.unit_hint` | e.g. job, month, hour, page | މިސާލު: މަސައްކަތް، މަސް، ގަޑިއިރު، ޞަފްޙާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.unpaid` | Unpaid | ނުދައްކާ | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.updates` | Updates | އަޕްޑޭޓްތައް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.valid_until` | Valid until | މުއްދަތު ހަމަވާ ދުވަސް | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.value` | Value | އަގު | needs_review | New: OceanX Hub (Super Admin main office). |
| `hub.ventures.color` | Colour | ކުލަ | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.ventures.edit` | Edit {{name}} | {{name}} ބަދަލުކުރޭ | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.ventures.general` | General (no project) | އާންމު (ޕްރޮޖެކްޓެއް ނޫން) | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.ventures.name_hint` | e.g. OceanX Websites, Design studio, IT support | މިސާލު: OceanX ވެބްސައިޓް، ޑިޒައިން ސްޓޫޑިއޯ، އައިޓީ ސަޕޯޓް | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.ventures.new` | New project | އައު ޕްރޮޖެކްޓް | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.ventures.open` | Open {{name}} | {{name}} ހުޅުވާ | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.ventures.order` | Order in the list | ލިސްޓުގައި ހުންނަ ތަރުތީބު | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.ventures.pos_hint` | POS for restaurants, cafés, shops and supermarkets. | ރެސްޓޯރަންޓް، ކެފޭ، ފިހާރަ އަދި ސުޕަރމާކެޓްތަކަށް ޕީއޯއެސް. | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.ventures.project` | Project | ޕްރޮޖެކްޓް | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.ventures.project_subtitle` | Everything for this project: leads, clients, prices, documents, jobs and support. | މި ޕްރޮޖެކްޓާ ގުޅޭ ހުރިހާ ކަމެއް: ލީޑްސް، ކްލައިންޓުން، އަގު، ޑޮކިއުމަންޓް، ޖޮބް އަދި ސަޕޯޓް. | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `hub.ventures.title` | Your projects | ތިޔަ ޕްރޮޖެކްޓްތައް | needs_review | New: OceanX Hub projects (each business line) and jobs. |
| `import.check` | Check the file | ފައިލް ޗެކްކުރޭ | needs_review | Refunds, GST report and import add-ons. |
| `import.check_first` | Check the file first: nothing is saved until you press Import. | ފުރަތަމަ ފައިލް ޗެކްކުރައްވާ: އިމްޕޯޓް ފިއްތަވަންދެން އެއްވެސް އެއްޗެއް ރައްކާ ނުވާނެ. | needs_review | Refunds, GST report and import add-ons. |
| `import.choose_file` | Choose a CSV file | CSV ފައިލެއް ހޮއްވަވާ | needs_review | Refunds, GST report and import add-ons. |
| `import.done_one` | {{count}} record imported | {{count}} ރެކޯޑު އިމްޕޯޓްކުރެވިއްޖެ | needs_review | Refunds, GST report and import add-ons. |
| `import.done_other` | {{count}} records imported | {{count}} ރެކޯޑު އިމްޕޯޓްކުރެވިއްޖެ | needs_review | Refunds, GST report and import add-ons. |
| `import.errors.duplicate_in_file` | appears twice in the file | ފައިލުގައި ދެފަހަރު އެބައޮތް | needs_review | Refunds, GST report and import add-ons. |
| `import.fields.address` | Address | އެޑްރެސް | needs_review | Refunds, GST report and import add-ons. |
| `import.fields.category` | Category | ކެޓަގަރީ | needs_review | Refunds, GST report and import add-ons. |
| `import.fields.company` | Company | ކުންފުނި | needs_review | Refunds, GST report and import add-ons. |
| `import.fields.costPrice` | Cost price | ގަތް އަގު | needs_review | Refunds, GST report and import add-ons. |
| `import.fields.creditLimit` | Credit limit | ކްރެޑިޓް ލިމިޓް | needs_review | Refunds, GST report and import add-ons. |
| `import.fields.email` | Email | އީމެއިލް | needs_review | Refunds, GST report and import add-ons. |
| `import.fields.name` | Name | ނަން | needs_review | Refunds, GST report and import add-ons. |
| `import.fields.phone` | Phone | ފޯނު | needs_review | Refunds, GST report and import add-ons. |
| `import.fields.sellingPrice` | Selling price | ވިއްކާ އަގު | needs_review | Refunds, GST report and import add-ons. |
| `import.fields.sku` | SKU / barcode | SKU / ބާކޯޑު | needs_review | Refunds, GST report and import add-ons. |
| `import.fields.stock` | Stock now | މިހާރު ސްޓޮކް | needs_review | Refunds, GST report and import add-ons. |
| `import.fields.taxNumber` | TIN | TIN | needs_review | Refunds, GST report and import add-ons. |
| `import.fields.unit` | Unit | ޔުނިޓް | needs_review | Refunds, GST report and import add-ons. |
| `import.file_hint` | From Excel: File → Save as → CSV. Or copy the cells in Excel (with the heading row) and paste them below. | Excel އިން: File → Save as → CSV. ނުވަތަ Excel ގައި ސެލްތައް (ސުރުޚީގެ ލައިނާއެކު) ކޮޕީކޮށް ތިރީގައި ޕޭސްޓްކުރައްވާ. | needs_review | Refunds, GST report and import add-ons. |
| `import.import_now_one` | Import {{count}} row | {{count}} ލައިން އިމްޕޯޓްކުރޭ | needs_review | Refunds, GST report and import add-ons. |
| `import.import_now_other` | Import {{count}} rows | {{count}} ލައިން އިމްޕޯޓްކުރޭ | needs_review | Refunds, GST report and import add-ons. |
| `import.kinds.customers` | Customers | ކަސްޓަމަރުން | needs_review | Refunds, GST report and import add-ons. |
| `import.kinds.products` | Products | ބާވަތްތައް | needs_review | Refunds, GST report and import add-ons. |
| `import.match_columns` | Match the columns | ކޮލަމްތައް ގުޅުއްވާ | needs_review | Refunds, GST report and import add-ons. |
| `import.match_hint_one` | {{count}} row found. Tell us which column is which. | {{count}} ލައިން ފެނިއްޖެ. ކޮން ކޮލަމަކީ ކޮބައިކަން ބުނެދެއްވާ. | needs_review | Refunds, GST report and import add-ons. |
| `import.match_hint_other` | {{count}} rows found. Tell us which column is which. | {{count}} ލައިން ފެނިއްޖެ. ކޮން ކޮލަމަކީ ކޮބައިކަން ބުނެދެއްވާ. | needs_review | Refunds, GST report and import add-ons. |
| `import.name_required` | Choose the column with the names. | ނަންތައް ހުރި ކޮލަމް ހޮއްވަވާ. | needs_review | Refunds, GST report and import add-ons. |
| `import.paste` | Or paste from Excel | ނުވަތަ Excel އިން ޕޭސްޓްކުރައްވާ | needs_review | Refunds, GST report and import add-ons. |
| `import.paste_placeholder` | Paste here, with the heading row first | މިތާ ޕޭސްޓްކުރައްވާ، ފުރަތަމަ ސުރުޚީގެ ލައިން | needs_review | Refunds, GST report and import add-ons. |
| `import.preview_ready` | Checked. Nothing is saved yet. Press Import to save. | ޗެކްކުރެވިއްޖެ. އަދި އެއްވެސް އެއްޗެއް ރައްކާ ނުވޭ. ރައްކާކުރެއްވުމަށް އިމްޕޯޓް ފިއްތަވާ. | needs_review | Refunds, GST report and import add-ons. |
| `import.result.categories` | New categories | އައު ކެޓަގަރީ | needs_review | Refunds, GST report and import add-ons. |
| `import.result.created` | New | އައު | needs_review | Refunds, GST report and import add-ons. |
| `import.result.skipped` | Already there (skipped) | ކުރިން ހުރި (ދޫކޮށްލެވުނު) | needs_review | Refunds, GST report and import add-ons. |
| `import.result.updated` | Updated | އަޕްޑޭޓްކުރެވުނު | needs_review | Refunds, GST report and import add-ons. |
| `import.row_error` | line {{row}} ({{reason}}) | ލައިން {{row}} ({{reason}}) | needs_review | Refunds, GST report and import add-ons. |
| `import.row_errors_one` | {{count}} row was left out: | {{count}} ލައިން ދޫކޮށްލެވިއްޖެ: | needs_review | Refunds, GST report and import add-ons. |
| `import.row_errors_other` | {{count}} rows were left out: | {{count}} ލައިން ދޫކޮށްލެވިއްޖެ: | needs_review | Refunds, GST report and import add-ons. |
| `import.saved` | Imported and saved. | އިމްޕޯޓްކޮށް ރައްކާކުރެވިއްޖެ. | needs_review | Refunds, GST report and import add-ons. |
| `import.skip_field` | — Not in my file — | — އަހަރެންގެ ފައިލުގައި ނެތް — | needs_review | Refunds, GST report and import add-ons. |
| `import.subtitle` | Bring in your products and customers from Excel or from another POS in a few minutes. | ތިޔަ ބާވަތްތަކާއި ކަސްޓަމަރުން Excel އިން ނުވަތަ އެހެން POS އަކުން މިނެޓުކޮޅެއްގައި ގެނެސްލައްވާ. | needs_review | Refunds, GST report and import add-ons. |
| `import.template` | Download a sample file | މިސާލު ފައިލް ޑައުންލޯޑްކުރޭ | needs_review | Refunds, GST report and import add-ons. |
| `import.title` | Import | އިމްޕޯޓް | needs_review | Refunds, GST report and import add-ons. |
| `import.too_many` | Up to {{max}} rows at a time. Split the file into smaller parts. | އެއްފަހަރާ ގިނަވެގެން {{max}} ލައިން. ފައިލް ކުދި ބައިބަޔަށް ބައްލަވާ. | needs_review | Refunds, GST report and import add-ons. |
| `import.update_existing` | Update ones I already have | ކުރިން ހުރި ތަކެތި އަޕްޑޭޓްކުރޭ | needs_review | Refunds, GST report and import add-ons. |
| `import.update_existing_hint_customers` | Same phone (or same name when there is no phone): update their details. Off: skip them. | ހަމަ އެ ފޯނު (ފޯނު ނެތްނަމަ ހަމަ އެ ނަން): މަޢުލޫމާތު އަޕްޑޭޓްކުރޭ. ނިއްވާފައި: ދޫކޮށްލާ. | needs_review | Refunds, GST report and import add-ons. |
| `import.update_existing_hint_products` | Same SKU (or same name when there is no SKU): update its name, prices and category. Off: skip it. | ހަމަ އެ SKU (SKU ނެތްނަމަ ހަމަ އެ ނަން): ނަމާއި އަގުތަކާއި ކެޓަގަރީ އަޕްޑޭޓްކުރޭ. ނިއްވާފައި: ދޫކޮށްލާ. | needs_review | Refunds, GST report and import add-ons. |
| `inventory.add_shop_product` | Add product | ތަކެތި އިތުރުކުރޭ | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.add_shop_product_hint` | A product for sale, with its stock in the store and on the rack. | ވިއްކާ ތަކެތި، ސްޓޯރާއި ރެކުގައި ހުރި ސްޓޮކާއެކު. | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.add_supply` | Add stock item | ސްޓޮކް އައިޓަމެއް އިތުރުކުރޭ | needs_review | Loanwords ސްޓޮކް/އައިޓަމް follow existing inventory strings. Alternative: ސްޓޮކަށް ތަކެއްޗެއް އިތުރުކުރޭ. |
| `inventory.add_supply_hint` | For things you use but don't sell, like a milk powder packet, cups or syrup. Tracked in stock, hidden from the POS. | ބޭނުންކުރާ ނަމަވެސް ނުވިއްކާ ތަކެތި، މިސާލަކަށް މިލްކް ޕައުޑަރު ޕެކެޓެއް، ކަޕު ނުވަތަ ސިރަޕް. ސްޓޮކުގައި ބަލަހައްޓާނެ، POSގައި ނުފެންނާނެ. | needs_review | Milk powder and cups rendered as loanwords (މިލްކް ޕައުޑަރު, ކަޕު); confirm local café usage (e.g. ކިރުގަނޑު). |
| `inventory.adjust` | Adjust stock | ސްޓޮކް އެޑްޖަސްޓްކުރޭ | needs_review | Loanword ސްޓޮކް އެޑްޖަސްޓްކުރޭ follows existing perm.inventory_adjust. Native alternative: ސްޓޮކް ރަނގަޅުކުރޭ. |
| `inventory.alert_at` | Alert at {{n}} | {{n}} ގައި އެލާޓް | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.barcode` | Barcode / SKU | ބާކޯޑް / އެސްކޭޔޫ | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.barcode_hint` | Scan the product barcode into this box. | މި ބޮކްސަށް ތަކެއްޗުގެ ބާކޯޑް ސްކޭން ކުރައްވާ. | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.case_count_one` | {{count}} case | {{count}} ކޭސް | needs_review | New: shop store stock in cases. |
| `inventory.case_count_other` | {{count}} cases | {{count}} ކޭސް | needs_review | New: shop store stock in cases. |
| `inventory.cases` | Cases | ކޭސް | needs_review | New: shop store stock in cases. |
| `inventory.cases_of` | Cases of {{n}} | {{n}} ގެ ކޭސް | needs_review | New: shop store stock in cases. |
| `inventory.cases_to_open` | Cases to open | ހުޅުވާ ކޭސް | needs_review | New: shop store stock in cases. |
| `inventory.in_store` | In store | ސްޓޯރުގައި | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.kinds.supplies` | Ingredients & supplies | ތަކެތި އަދި ސަޕްލައިސް | needs_review | ތަކެތި for ingredients matches products.add_ingredient; ސަޕްލައިސް is a loanword. |
| `inventory.location` | Where | ހުރި ތަން | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.loose_pieces` | Loose {{unit}} | ލޫސް {{unit}} | needs_review | New: shop store stock in cases. |
| `inventory.low_in_store` | Low in store | ސްޓޯރުގައި މަދު | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.low_on_rack` | Low on rack | ރެކުގައި މަދު | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.modes.set` | Set counted quantity | ގުނި އަދަދު ސެޓްކުރޭ | needs_review | 'Set counted quantity' — ގުނި އަދަދު ސެޓްކުރޭ; confirm. |
| `inventory.modes.wastage` | Record wastage | ގެއްލުނު / ހަލާކުވި ތަކެތި ރެކޯޑުކުރޭ | needs_review | Wastage rendered as ގެއްލުނު / ހަލާކުވި ތަކެތި (lost/spoiled). Alternative loanword: ވޭސްޓޭޖް. Also inventory.types.wastage. |
| `inventory.on_rack` | On rack | ރެކުގައި | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.opening_rack` | Stock on rack now | މިހާރު ރެކުގައި ހުރި ސްޓޮކް | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.opening_store` | Stock in store now | މިހާރު ސްޓޯރުގައި ހުރި ސްޓޮކް | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.pack_size` | Pieces per case | ކޭހެއްގައި ހުންނަ އަދަދު | needs_review | New: shop store stock in cases. |
| `inventory.pack_size_hint` | Store stock is counted in cases. Use 1 if it comes loose. | ސްޓޯރުގެ ސްޓޮކް ގުނަނީ ކޭހުން. ލޫހަށް އަންނަ ނަމަ 1 ޖައްސަވާ. | needs_review | New: shop store stock in cases. |
| `inventory.per_case` | Cost per case | ކޭހަކަށް ޚަރަދު | needs_review | New: shop store stock in cases. |
| `inventory.per_case_hint` | {{n}} {{unit}} per case | ކޭހެއްގައި {{n}} {{unit}} | needs_review | New: shop store stock in cases. |
| `inventory.rack_alert` | Rack alert level | ރެކުގެ އެލާޓް ލެވެލް | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.rack_alert_hint` | Alert when this many or fewer are left on the rack (e.g. 5). | ރެކުގައި މިހާ އަދަދަކަށް ނުވަތަ މަދުވުމުން އެލާޓް (މިސާލު 5). | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.refill` | Refill rack | ރެކު ފުރާ | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.refill_hint` | Moves goods from the store to the rack. The store goes down by the same amount. | ސްޓޯރުން ތަކެތި ރެކަށް ބަދަލުކުރޭ. ސްޓޯރުން އެހައި އަދަދެއް މަދުވާނެ. | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.refill_qty` | Quantity to put on the rack | ރެކަށް ލާ އަދަދު | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.refill_result` | After this: {{rack}} on rack, {{store}} in store | މީގެ ފަހުން: ރެކުގައި {{rack}}، ސްޓޯރުގައި {{store}} | needs_review | New: shop store stock in cases. |
| `inventory.refill_title` | Refill the rack from the store | ސްޓޯރުން ރެކު ފުރުން | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.refilled` | Rack refilled: {{shop}} {{unit}} on rack, {{store}} {{unit}} left in store | ރެކު ފުރިއްޖެ: ރެކުގައި {{shop}} {{unit}}، ސްޓޯރުގައި {{store}} {{unit}} ބާކީ | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.refilled_cases` | Rack refilled: {{shop}} on rack, {{store}} left in store | ރެކު ފުރިއްޖެ: ރެކުގައި {{shop}}، ސްޓޯރުގައި {{store}} ބާކީ | needs_review | New: shop store stock in cases. |
| `inventory.store_alert` | Store alert level | ސްޓޯރުގެ އެލާޓް ލެވެލް | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.store_alert_cases` | Store alert level (cases) | ސްޓޯރުގެ އެލާޓް (ކޭސް) | needs_review | New: shop store stock in cases. |
| `inventory.store_alert_hint` | Time to reorder from the supplier when the store gets this low. | ސްޓޯރުގައި މިހާ މަދުވުމުން ސަޕްލަޔަރުން އަލުން ގަންނަ ވަގުތު. | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.store_alert_pcs` | Store alert level (pieces) | ސްޓޯރުގެ އެލާޓް (އަދަދު) | needs_review | New: shop store stock in cases. |
| `inventory.total_paid` | Total paid | ޖުމްލަ ދެއްކި | needs_review | New: enter total paid for bulk stock purchases. |
| `inventory.total_paid_hint` | For a bulk buy: what you paid for the whole opening stock. The cost per unit is worked out. | ގިނައިން ގަތުމުގައި: ފުރަތަމަ ސްޓޮކު ހުރިހާ އެއްޗަކަށް ދެއްކި އަދަދު. އެއްޗަކަށް ވާ އަގު ހިސާބުކުރެވޭނެ. | needs_review | New: enter total paid for bulk stock purchases. |
| `inventory.transfer` | Transfer | ޓްރާންސްފަރ | needs_review | Loanword ޓްރާންސްފަރ, from existing addons.descriptions.advanced_inventory. Native alternative: ބަދަލުކުރުން. |
| `inventory.types.refill` | Rack refill | ރެކު ފުރުން | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `inventory.types.transfer_in` | Transfer in | ޓްރާންސްފަރ (ލިބުނު) | needs_review | Rendered with parenthetical (ލިބުނު); alternative: ވަދެފައިވާ ޓްރާންސްފަރ. |
| `inventory.types.wastage` | Wastage | ގެއްލުނު / ހަލާކުވި | needs_review | See inventory.modes.wastage. |
| `invoices.issue` | Issue invoice | އިންވޮއިސް ނެރޭ | needs_review | 'Issue invoice' as އިންވޮއިސް ނެރޭ (lit. 'release/publish'). Alternatives: އިންވޮއިސް ފައިނަލްކުރޭ, އިޝޫކުރޭ. Also status_labels.issued (ނެރެފައި), documents.actions_done.issue, activity.actions.invoice_issued, documents.confirm.issue_title. |
| `loans.all_of_it` | All of it ({{amount}}) | ހުރިހާ ފައިސާ ({{amount}}) | needs_review | Gravity Budget: Loans tab (new). |
| `loans.amount_back` | Amount | އަދަދު | needs_review | Gravity Budget: Loans tab (new). |
| `loans.card_collect_body` | Owes you: {{list}} | ތިބާއަށް ދޭންޖެހޭ: {{list}} | needs_review | Gravity Budget: Loans tab (new). |
| `loans.card_collect_title` | Salary day: money to collect | މުސާރަ ދުވަސް: ލިބެންޖެހޭ ފައިސާ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.card_due_title` | Money to collect today | މިއަދު ލިބެންޖެހޭ ފައިސާ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.card_return_body` | You owe: {{list}} | ތިބާ ދޭންޖެހޭ: {{list}} | needs_review | Gravity Budget: Loans tab (new). |
| `loans.card_return_due_title` | Money to return today | މިއަދު އަނބުރާ ދޭންޖެހޭ ފައިސާ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.card_return_title` | Salary day: money to return | މުސާރަ ދުވަސް: އަނބުރާ ދޭންޖެހޭ ފައިސާ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.copied` | Reminder copied. Paste it in Viber or SMS. | ހަނދާންކޮށްދިނުމުގެ މެސެޖް ކޮޕީކުރެވިއްޖެ. ވައިބަރު ނުވަތަ އެސްއެމްއެސްގައި ޕޭސްޓް ކުރައްވާ. | needs_review | Gravity Budget: Loans tab (new). |
| `loans.count_since_one` | {{count}} loan · {{date}} | {{count}} ދަރަނި · {{date}} | needs_review | Gravity Budget: Loans tab (new). |
| `loans.count_since_other` | {{count}} loans · last {{date}} | {{count}} ދަރަނި · ފަހު {{date}} | needs_review | Gravity Budget: Loans tab (new). |
| `loans.due_on` | Due {{date}} | {{date}} ގައި | needs_review | Gravity Budget: Loans tab (new). |
| `loans.due_reminder` | Due {{date}} · reminder on salary day | {{date}} ގައި · މުސާރަ ދުވަހު ހަނދާންކޮށްދޭނެ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.empty_gave` | No money lent yet | އަދި އެއްވެސް ފައިސާއެއް ދަރަންޏަށް ނުދޭ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.empty_hint` | Tap "New loan" to note money you lent or borrowed. You will be reminded on salary day. | ދިން ނުވަތަ ނެގި ފައިސާ ނޯޓުކުރަން "އާ ދަރަންޏެއް" އަށް ފިއްތަވާ. މުސާރަ ލިބޭ ދުވަހު ހަނދާންކޮށްދޭނެ. | needs_review | Gravity Budget: Loans tab (new). |
| `loans.empty_took` | No money borrowed | ދަރަންޏަށް ނަގާފައިވާ ފައިސާއެއް ނެތް | needs_review | Gravity Budget: Loans tab (new). |
| `loans.fully_paid` | Fully paid | ފުރިހަމައަށް ދައްކާފައި | needs_review | Gravity Budget: Loans tab (new). |
| `loans.gave_more` | Gave more | އިތުރަށް ދިނީ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.got_back_from` | Money back from {{name}} | {{name}} ގެ ފަރާތުން އަނބުރާ ލިބުނު ފައިސާ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.got_money_back` | Got money back | ފައިސާ އަނބުރާ ލިބުނު | needs_review | Gravity Budget: Loans tab (new). |
| `loans.history` | History | ތާރީޚު | needs_review | Gravity Budget: Loans tab (new). |
| `loans.i_gave_money` | 💚 I gave money | 💚 އަހަރެން ފައިސާ ދިނީ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.i_owe` | I owe | އަހަރެން ދޭންޖެހޭ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.i_paid_back` | I paid back | އަހަރެން އަނބުރާ ދެއްކީ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.i_took_money` | 🔴 I took money | 🔴 އަހަރެން ފައިސާ ނެގީ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.kind_gave` | Gave {{amount}} | {{amount}} ދިނީ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.kind_received` | Got back {{amount}} | {{amount}} އަނބުރާ ލިބުނު | needs_review | Gravity Budget: Loans tab (new). |
| `loans.kind_repaid` | Paid back {{amount}} | {{amount}} އަނބުރާ ދެއްކީ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.kind_took` | Took {{amount}} | {{amount}} ނެގީ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.later` | Later | ފަހުން | needs_review | Gravity Budget: Loans tab (new). |
| `loans.nav` | Loans | ދަރަނި | needs_review | Gravity Budget: Loans tab (new). |
| `loans.new` | New loan | އާ ދަރަންޏެއް | needs_review | Gravity Budget: Loans tab (new). |
| `loans.new_with` | New loan with {{name}} | {{name}} އާއެކު އާ ދަރަންޏެއް | needs_review | Gravity Budget: Loans tab (new). |
| `loans.open_loans` | Open loans | ދަރަނި ބައްލަވާ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.optional` | Optional | ބޭނުންނަމަ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.overdue` | Overdue | ތާރީޚު ފަހަނައަޅައިފި | needs_review | Gravity Budget: Loans tab (new). |
| `loans.paid_back` | Paid back | އަނބުރާ ދައްކާފައި | needs_review | Gravity Budget: Loans tab (new). |
| `loans.paid_back_on` | Paid back {{date}} | {{date}} ގައި އަނބުރާ ދައްކާފައި | needs_review | Gravity Budget: Loans tab (new). |
| `loans.paid_back_to` | Paid back to {{name}} | {{name}} އަށް އަނބުރާ ދެއްކި | needs_review | Gravity Budget: Loans tab (new). |
| `loans.people_owe_me` | People owe me | އަހަރެންނަށް ދޭންޖެހޭ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.person` | Person | މީހާ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.phone_optional` | Phone (optional) | ފޯނު (ބޭނުންނަމަ) | needs_review | Gravity Budget: Loans tab (new). |
| `loans.remind_name` | Remind {{name}} | {{name}} އަށް ހަނދާންކޮށްދޭ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.reminder_hint` | You will be reminded on salary day (the 30th) every month until it is paid back. | ދައްކައި ނިމެންދެން ކޮންމެ މަހެއްގެ މުސާރަ ލިބޭ ދުވަހު (30) ހަނދާންކޮށްދޭނެ. | needs_review | Gravity Budget: Loans tab (new). |
| `loans.reminder_text` | Hi {{name}}, a friendly reminder about the {{amount}} I lent you. Thank you! 🙂 | {{name}}، އަހަރެން ދިން {{amount}} އާ ބެހޭގޮތުން ހަނދާންކޮށްދިނުމެއް. ޝުކުރިއްޔާ! 🙂 | needs_review | Gravity Budget: Loans tab (new). |
| `loans.remove_entry` | Remove this line | މި ލައިން ފޮހެލާ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.remove_entry_body` | Remove this loan or payment if it was added by mistake. | ކުށުން އިތުރުކުރެވުނު ދަރަންޏެއް ނުވަތަ ފައިސާ ދެއްކުމެއްނަމަ ފޮހެލާ. | needs_review | Gravity Budget: Loans tab (new). |
| `loans.remove_person` | Remove {{name}} | {{name}} ފޮހެލާ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.remove_person_body` | This removes the person and every loan and payment with them. | މިއިން އެ މީހާއާއި، އެމީހަކާ ގުޅޭ ހުރިހާ ދަރަންޏާއި ފައިސާ ދެއްކުމެއް ފޮހެލެވޭނެ. | needs_review | Gravity Budget: Loans tab (new). |
| `loans.return_by` | Return by | އަނބުރާ ދޭންވީ ތާރީޚު | needs_review | Gravity Budget: Loans tab (new). |
| `loans.sa_all_hint` | Until this is on, only accounts you turn it on for (in their page) see the Loans tab. | މިއީ ހުޅުވާލަންދެން، ދަރަނީގެ ޓެބް ފެންނާނީ ތިބާ (އެ އެކައުންޓުގެ ޕޭޖުން) ހުޅުވާދޭ އެކައުންޓުތަކަށް އެކަނި. | needs_review | Gravity Budget: Loans tab (new). |
| `loans.sa_all_off` | Off: only accounts turned on one by one. | ބަންދު: އެކިއެކި ހުޅުވާދީފައިވާ އެކައުންޓުތަކަށް އެކަނި. | needs_review | Gravity Budget: Loans tab (new). |
| `loans.sa_all_on` | On: every Gravity Budget account has the Loans tab. | ހުޅުވާލެވިފައި: ހުރިހާ Gravity Budget އެކައުންޓެއްގައި ދަރަނީގެ ޓެބް އެބައޮތް. | needs_review | Gravity Budget: Loans tab (new). |
| `loans.sa_all_switch` | Loans for all Budget accounts | ހުރިހާ ބަޖެޓް އެކައުންޓުތަކަށް ދަރަނި | needs_review | Gravity Budget: Loans tab (new). |
| `loans.sa_all_title` | Loans for everyone | ހުރިހާ އެންމެނަށް ދަރަނި | needs_review | Gravity Budget: Loans tab (new). |
| `loans.sa_hint` | Turn a new feature on for this account only, to try it before everyone gets it. | ހުރިހާ އެންމެނަށް ދިނުމުގެ ކުރިން ޓެސްޓްކުރުމަށް، މި އެކައުންޓަށް އެކަނި އާ ފީޗަރެއް ހުޅުވާ. | needs_review | Gravity Budget: Loans tab (new). |
| `loans.sa_switch` | Loans | ދަރަނި | needs_review | Gravity Budget: Loans tab (new). |
| `loans.sa_switch_hint` | A Loans tab: money lent and borrowed, with a reminder every salary day. | ދަރަނީގެ ޓެބެއް: ދިން އަދި ނެގި ފައިސާ، ކޮންމެ މުސާރަ ދުވަހަކު ހަނދާންކޮށްދިނުމާއެކު. | needs_review | Gravity Budget: Loans tab (new). |
| `loans.sa_title` | New features (early access) | އާ ފީޗަރތައް (ކުރިއްސުރެ) | needs_review | Gravity Budget: Loans tab (new). |
| `loans.salary_day` | Salary day | މުސާރަ ދުވަސް | needs_review | Gravity Budget: Loans tab (new). |
| `loans.salary_day_reminder` | Reminder every salary day (the 30th) | ކޮންމެ މުސާރަ ދުވަހަކު (30) ހަނދާންކޮށްދޭނެ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.save` | Save loan | ދަރަނި ރައްކާކުރޭ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.save_part` | Save this amount | މި އަދަދު ރައްކާކުރޭ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.saved` | Loan saved | ދަރަނި ރައްކާކުރެވިއްޖެ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.send_reminder` | Send a polite reminder | ފަސޭހަ ހަނދާންކޮށްދިނުމެއް ފޮނުވާ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.still_owes` | {{name}} still owes you {{amount}} | {{name}} ތިބާއަށް އަދިވެސް {{amount}} ދޭންޖެހޭ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.still_owes_you` | {{name}} still owes you | {{name}} ތިބާއަށް އަދިވެސް ދޭންޖެހޭ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.tab_gave` | I gave | އަހަރެން ދިން | needs_review | Gravity Budget: Loans tab (new). |
| `loans.tab_took` | I took | އަހަރެން ނެގި | needs_review | Gravity Budget: Loans tab (new). |
| `loans.title` | Loans | ދަރަނި | needs_review | Gravity Budget: Loans tab (new). |
| `loans.took_more` | Took more | އިތުރަށް ނެގީ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.took_reminder_note` | You will be reminded on salary day (the 30th) every month until it is all paid back. | ހުރިހާ ފައިސާއެއް ދައްކައި ނިމެންދެން ކޮންމެ މަހެއްގެ މުސާރަ ލިބޭ ދުވަހު (30) ހަނދާންކޮށްދޭނެ. | needs_review | Gravity Budget: Loans tab (new). |
| `loans.type` | Type | ބާވަތް | needs_review | Gravity Budget: Loans tab (new). |
| `loans.you_owe_name` | You owe {{name}} | ތިބާ {{name}} އަށް ދޭންޖެހޭ | needs_review | Gravity Budget: Loans tab (new). |
| `loans.you_still_owe` | You still owe {{name}} {{amount}} | ތިބާ {{name}} އަށް އަދިވެސް {{amount}} ދޭންޖެހޭ | needs_review | Gravity Budget: Loans tab (new). |
| `menu_i18n.description_in` | Description in {{language}} | {{language}} ބަހުން ތަފްޞީލު | needs_review | New: labels for item names in other languages. |
| `menu_i18n.hint` | Shown on the QR menu when a customer picks this language. Leave empty to show the main name. | ކަސްޓަމަރަކު މި ބަސް ޚިޔާރުކުރުމުން ކިއުއާރް މެނޫގައި ފެންނާނީ މިއެވެ. ހުސްކޮށް ބަހައްޓައިފިނަމަ މައި ނަން ފެންނާނެއެވެ. | needs_review | New: labels for item names in other languages. |
| `menu_i18n.message_in` | Welcome message in {{language}} | {{language}} ބަހުން މަރުޙަބާ މެސެޖު | needs_review | New: labels for item names in other languages. |
| `menu_i18n.more_languages` | More languages | އިތުރު ބަސްތައް | needs_review | New: labels for item names in other languages. |
| `menu_i18n.name_in` | Name in {{language}} | {{language}} ބަހުން ނަން | needs_review | New: labels for item names in other languages. |
| `modules.budget` | Budget | ބަޖެޓް | needs_review | Gravity Budget (new product). Machine-suggested; please check. |
| `modules.finance` | Income & expenses | އާމްދަނީއާއި ޚަރަދު | needs_review | New: Gravity Flow. |
| `modules.fuel` | Fuel shed | ތެޔޮ ފިހާރަ | needs_review | Theyo Fihaara in Super Admin; please check. |
| `modules.purchases` | Purchases | ގަތުން | needs_review | Alternative loanword: ޕާޗޭސް. |
| `nav.billing` | Billing | ބިލިންގ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `nav.closings` | Day closing | ދުވަސް ނިންމުން | needs_review | POS: end-of-day cash closing (new). |
| `nav.group_catalog_retail` | Products & stock | ތަކެތިއާއި ސްޓޮކް | needs_review | New: retail shops menu section. |
| `nav.group_staff` | Staff | ސްޓާފުން | needs_review | Plain translation using existing app terms. |
| `nav.import` | Import | އިމްޕޯޓް | needs_review | Refunds, GST report and import add-ons. |
| `nav.payroll` | Salary sheets | މުސާރަ ޝީޓްތައް | needs_review | "Salary sheet" = މުސާރަ ޝީޓް (މުސާރަ from expenses.categories.salaries). Alternative: މުސާރަ ލިސްޓު. |
| `nav.products` | Products | ތަކެތި | needs_review | New: retail shops (stock check, barcode). |
| `nav.rota` | Duty rota | ޑިއުޓީ ރޯސްޓަރު | needs_review | "Rota" rendered as ޑިއުޓީ ރޯސްޓަރު (loanword). Alternatives: ޑިއުޓީ ލިސްޓު, ޑިއުޓީ ޝެޑިއުލް. |
| `nav.stock_check` | Stock check | ސްޓޮކް ބެލުން | needs_review | New: retail shops (stock check, barcode). |
| `notify.low_on_rack` | Low on rack: {{product}} ({{quantity}} left on rack, {{store}} in store) | ރެކުގައި މަދު: {{product}} (ރެކުގައި {{quantity}} ބާކީ، ސްޓޯރުގައި {{store}}) | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `onboarding.steps_retail.categories` | Create product categories | ތަކެތީގެ ކެޓަގަރީތައް ހަދާ | needs_review | New/updated: shops on the platform. |
| `onboarding.steps_retail.categories_hint` | e.g. Groceries, Drinks, Household. | މިސާލު: ގްރޮސަރީ، ބުއިން، ގޭބިސީ ތަކެތި. | needs_review | New/updated: shops on the platform. |
| `onboarding.steps_retail.products` | Add your products | ތަކެތި އިތުރުކުރައްވާ | needs_review | New/updated: shops on the platform. |
| `onboarding.steps_retail.products_hint` | Barcode, price and stock in store and on rack. | ބާކޯޑް، އަގު، އަދި ސްޓޯރާއި ރެކުގެ ސްޓޮކް. | needs_review | New/updated: shops on the platform. |
| `onboarding.title` | Get set up | ސެޓްއަޕް ކުރައްވާ | needs_review | 'Get set up' → ސެޓްއަޕް ކުރައްވާ. |
| `payments.kinds.refund` | Refund | ރީފަންޑް | needs_review | Refunds, GST report and import add-ons. |
| `payments.reference_pv_hint` | Payment voucher (PV), cheque or transfer number. | ޕޭމަންޓް ވައުޗަރު (ޕީވީ)، ޗެކު ނުވަތަ ޓްރާންސްފަރ ނަންބަރު. | needs_review | New: company and government accounts (PO / PV). |
| `perm.branding_manage` | Manage the company stamp and document signatures | ކުންފުނީގެ ތައްގަނޑާއި ލިޔެކިޔުންތަކުގެ ސޮއި ބެލެހެއްޓުން | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `perm.budget_manage` | Add and change spending, budgets, bills and goals | ޚަރަދު، ބަޖެޓް، ބިލާއި އަމާޒުތައް އިތުރުކުރުމާއި ބަދަލުކުރުން | needs_review | Gravity Budget (new product). Machine-suggested; please check. |
| `perm.budget_view` | View budget, spending and goals | ބަޖެޓް، ޚަރަދާއި އަމާޒުތައް ބެލުން | needs_review | Gravity Budget (new product). Machine-suggested; please check. |
| `perm.credit_create` | Make credit sales | ދަރަންޏަށް ވިއްކާ | needs_review | Depends on the credit terminology decision above. |
| `perm.credit_view` | View customer due | ކަސްޓަމަރުންގެ ދަރަނި ބަލާ | needs_review | Depends on the credit terminology decision above. |
| `perm.finance_manage` | Add, change and delete income and expenses | އާމްދަނީއާއި ޚަރަދު ލިޔުން، ބަދަލުކުރުމާއި ފޮހެލުން | needs_review | New: Gravity Flow. |
| `perm.finance_view` | View income, expenses and profit | އާމްދަނީ، ޚަރަދާއި ފައިދާ ބެލުން | needs_review | New: Gravity Flow. |
| `perm.fuel_credit` | Add credit customers and take their payments | ދަރަނި ކަސްޓަމަރުން އިތުރުކޮށް ފައިސާ ބަލައިގަތުން | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `perm.fuel_manage` | Change shed settings (prices, tanks, nozzles) and cancel sales | ފިހާރައިގެ ސެޓިންގްސް (އަގު، ޓޭންކު، ނޮޒަލް) ބަދަލުކުރުމާއި ވިއްކުން ކެންސަލްކުރުން | needs_review | Theyo Fihaara in Super Admin; please check. |
| `perm.fuel_sell` | Sell fuel at the till | ވިއްކާތަނުން ތެޔޮ ވިއްކުން | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `perm.fuel_stock` | Record fuel deliveries and tank dips | ތެޔޮ އައުމާއި ޓޭންކު ޑިޕް ލިޔުން | needs_review | Theyo Fihaara dashboard, till, tanks and credit; please check. |
| `perm.fuel_view` | View the fuel shed (sales, tanks, customers) | ތެޔޮ ފިހާރަ ބަލާ (ވިއްކުން، ޓޭންކު، ކަސްޓަމަރުން) | needs_review | Theyo Fihaara in Super Admin; please check. |
| `perm.gst_view` | View the GST report | ޖީއެސްޓީ ރިޕޯޓު ބަލާ | needs_review | Refunds, GST report and import add-ons. |
| `perm.import_run` | Import from a file | ފައިލަކުން އިމްޕޯޓްކުރޭ | needs_review | Refunds, GST report and import add-ons. |
| `perm.loyalty_view` | View loyalty points | ލޮޔަލްޓީ ޕޮއިންޓް ބަލާ | needs_review | ލޮޔަލްޓީ ޕޮއިންޓް — consistent with existing addons.names.loyalty. Native alternative not common. |
| `perm.payroll_manage` | Make and finalize salary sheets | މުސާރަ ޝީޓް ހަދައި ފައިނަލްކުރޭ | needs_review | "Finalize" rendered as loanword ފައިނަލްކުރޭ. Alternative: ނިންމާ / ކަށަވަރުކުރޭ. |
| `perm.payroll_view` | View salary sheets and salaries | މުސާރަ ޝީޓްތަކާއި މުސާރަ ބަލާ | needs_review | Plain translation using existing app terms. |
| `perm.pos_close_day` | Close the day (cash count) | ދުވަސް ނިންމުން (ކޭޝް ގުނުން) | needs_review | POS: end-of-day cash closing (new). |
| `perm.refunds_create` | Give refunds | ފައިސާ އަނބުރާ ދޭ | needs_review | Refunds, GST report and import add-ons. |
| `perm.rota_manage` | Edit the duty rota and shifts | ޑިއުޓީ ރޯސްޓަރާއި ޝިފްޓުތައް ބަދަލުކުރޭ | needs_review | "Shift" = ޝިފްޓު (loanword). |
| `perm.rota_view` | View the duty rota | ޑިއުޓީ ރޯސްޓަރު ބަލާ | needs_review | Plain translation using existing app terms. |
| `pos.only_left_on_rack_one` | Only {{count}} {{name}} left on the rack. | ރެކުގައި {{name}} ހުރީ {{count}} އެކަނި. | needs_review | New: shops cannot sell more than is on the rack. |
| `pos.only_left_on_rack_other` | Only {{count}} {{name}} left on the rack. | ރެކުގައި {{name}} ހުރީ {{count}} އެކަނި. | needs_review | New: shops cannot sell more than is on the rack. |
| `pos.open_credit` | Allow pay later (credit) | ފަހުން ފައިސާ ދެއްކުމުގެ ހުއްދަ (ކްރެޑިޓް) | needs_review | New: open a pay-later account from the POS. |
| `pos.open_credit_hint` | Opens a credit account so this customer can buy now and pay later. | މި ކަސްޓަމަރަށް މިހާރު ގަނެ ފަހުން ފައިސާ ދެއްކޭނެ ގޮތަށް ކްރެޑިޓް އެކައުންޓެއް ހުޅުވޭނެ. | needs_review | New: open a pay-later account from the POS. |
| `pos.order_types.in_store` | In store | ފިހާރައިން | needs_review | New: retail shops (stock check, barcode). |
| `pos.out_on_rack` | {{name}} is out of stock on the rack. | {{name}} ރެކުގައި ނެތް. | needs_review | New: shops cannot sell more than is on the rack. |
| `pos.search_retail` | Scan barcode or search… | ބާކޯޑް ސްކޭން ކުރައްވާ ނުވަތަ ހޯއްދަވާ… | needs_review | New: retail shops (stock check, barcode). |
| `print.authorized_signature` | Authorized signature | ހުއްދަދީފައިވާ ފަރާތުގެ ސޮއި | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `print.customer_ref` | PO No. | ޕީއޯ ނަންބަރު | needs_review | New: company and government accounts (PO / PV). |
| `print.payment_details` | Payment details | ފައިސާ ދައްކާނެ ގޮތް | needs_review | New: Gravity (quotation & invoice generator). |
| `print.received_by` | Received by | ބަލައިގަތީ | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `print.viber` | Viber: {{number}} | ވައިބަރ: {{number}} | needs_review | Business Viber number on quotations and invoices (new). |
| `products.gst_type` | GST type | ޖީއެސްޓީ ބާވަތް | needs_review | GST types, TINs and credit notes. |
| `products.gst_type_hints.exempt` | Not subject to GST, for example some health or education services. Input tax on it cannot be claimed. | ޖީއެސްޓީ ނުނެގޭ، މިސާލަކަށް ބައެއް ޞިއްޙީ ނުވަތަ ތަޢުލީމީ ޚިދުމަތް. މީގެ އިންޕުޓް ޓެކްސް ކްލެއިމް ނުކުރެވޭނެ. | needs_review | GST types, TINs and credit notes. |
| `products.gst_type_hints.standard` | GST is added at the business rate (or the rate below). | ވިޔަފާރީގެ ރޭޓުން (ނުވަތަ ތިރީގައިވާ ރޭޓުން) ޖީއެސްޓީ އިތުރުވާނެ. | needs_review | GST types, TINs and credit notes. |
| `products.gst_type_hints.zero_rated` | Sold at 0% GST, for example essential goods listed by MIRA. You can still claim input tax. | 0% ޖީއެސްޓީއާއެކު ވިއްކާ، މިސާލަކަށް MIRA ގެ ލިސްޓުގައިވާ ބޭނުންތެރި ތަކެތި. އިންޕުޓް ޓެކްސް ކްލެއިމްކުރެވޭނެ. | needs_review | GST types, TINs and credit notes. |
| `products.gst_types.exempt` | Exempt (no GST) | އިސްތިސްނާ (ޖީއެސްޓީ ނުނެގޭ) | needs_review | GST types, TINs and credit notes. |
| `products.gst_types.standard` | Standard (GST charged) | އާންމު (ޖީއެސްޓީ ނެގޭ) | needs_review | GST types, TINs and credit notes. |
| `products.gst_types.zero_rated` | Zero-rated (0%) | ޒީރޯ ރޭޓް (0%) | needs_review | GST types, TINs and credit notes. |
| `public_menu.menu_title` | Menu | މެނޫ | needs_review | New: dark QR menu design (big title, best-seller badge, items without a category). |
| `public_menu.more` | More | އިތުރު | needs_review | New: dark QR menu design (big title, best-seller badge, items without a category). |
| `public_menu.top` | TOP {{rank}} | ޓޮޕް {{rank}} | needs_review | New: dark QR menu design (big title, best-seller badge, items without a category). |
| `purchases.line_total` | Total paid | ޖުމްލަ ދެއްކި | needs_review | New: enter total paid for bulk stock purchases. |
| `purchases.line_total_hint` | Bought in bulk? Enter the total you paid for the line and the unit cost is worked out for you. | ގިނައިން ގަތީތޯ؟ އެ ލައިނަށް ދެއްކި ޖުމްލަ އަދަދު ލިޔުއްވާ، އެއްޗަކަށް ވާ އަގު އަމިއްލައަށް ހިސާބުކުރެވޭނެ. | needs_review | New: enter total paid for bulk stock purchases. |
| `qr.add_dish` | Add dish | ކާނާއެއް އިތުރުކުރޭ | needs_review | New: QR Menu → Menu items tab. |
| `qr.items_empty_hint` | Add your dishes with a photo and Dhivehi name. They appear on the QR menu right away. | ފޮޓޯއާއި ދިވެހި ނަމާއެކު ކާނާތައް އިތުރުކުރައްވާ. ކިއުއާރް މެނޫގައި ވަގުތުން ފެންނާނެއެވެ. | needs_review | New: QR Menu → Menu items tab. |
| `qr.items_no_dv_one` | {{count}} without a Dhivehi name | ދިވެހި ނަން ނެތް {{count}} | needs_review | New: QR Menu → Menu items tab. |
| `qr.items_no_dv_other` | {{count}} without a Dhivehi name | ދިވެހި ނަން ނެތް {{count}} | needs_review | New: QR Menu → Menu items tab. |
| `qr.items_no_photo_one` | {{count}} without a photo | ފޮޓޯ ނެތް {{count}} | needs_review | New: QR Menu → Menu items tab. |
| `qr.items_no_photo_other` | {{count}} without a photo | ފޮޓޯ ނެތް {{count}} | needs_review | New: QR Menu → Menu items tab. |
| `qr.items_summary_one` | {{count}} dish on the customer menu | ކަސްޓަމަރުންގެ މެނޫގައި {{count}} ކާނާ | needs_review | New: QR Menu → Menu items tab. |
| `qr.items_summary_other` | {{count}} dishes on the customer menu | ކަސްޓަމަރުންގެ މެނޫގައި {{count}} ކާނާ | needs_review | New: QR Menu → Menu items tab. |
| `qr.move_down` | Move down | ތިރިއަށް | needs_review | New: QR Menu → Menu items tab. |
| `qr.move_up` | Move up | މައްޗަށް | needs_review | New: QR Menu → Menu items tab. |
| `qr.no_dv_name` | No Dhivehi name yet | އަދި ދިވެހި ނަމެއް ނެތް | needs_review | New: QR Menu → Menu items tab. |
| `qr.tab_items` | Menu items | މެނޫގެ އައިޓަމްތައް | needs_review | New: QR Menu → Menu items tab. |
| `qr.tab_settings` | QR code & settings | ކިއުއާރް ކޯޑާއި ސެޓިންގްސް | needs_review | New: QR Menu → Menu items tab. |
| `quotations.convert` | Convert to invoice | އިންވޮއިސްއަކަށް ބަދަލުކުރޭ | needs_review | އިންވޮއިސްއަކަށް ބަދަލުކުރޭ follows existing perm.quotations_convert_to_invoice. |
| `refunds.confirm` | Refund about {{amount}} | ގާތްގަނޑަކަށް {{amount}} ރީފަންޑްކުރޭ | needs_review | Refunds, GST report and import add-ons. |
| `refunds.done` | Refund {{number}}: {{amount}} given back | ރީފަންޑް {{number}}: {{amount}} އަނބުރާ ދެވިއްޖެ | needs_review | Refunds, GST report and import add-ons. |
| `refunds.method` | Give money back by | ފައިސާ އަނބުރާ ދޭނެ ގޮތް | needs_review | Refunds, GST report and import add-ons. |
| `refunds.not_restocked` | not put back in stock | ސްޓޮކަށް އަނބުރާ ނުލެވޭ | needs_review | Refunds, GST report and import add-ons. |
| `refunds.print_credit_note` | Print credit note | ކްރެޑިޓް ނޯޓް ޕްރިންޓްކުރޭ | needs_review | GST types, TINs and credit notes. |
| `refunds.quantity_for` | Quantity to refund: {{name}} | ރީފަންޑްކުރާ އަދަދު: {{name}} | needs_review | Refunds, GST report and import add-ons. |
| `refunds.reason_hint` | For example: wrong item, damaged, customer changed their mind. | މިސާލަކަށް: ނުބައި އައިޓަމް، ހަލާކުވެފައި، ކަސްޓަމަރު ޚިޔާލު ބަދަލުކުރި. | needs_review | Refunds, GST report and import add-ons. |
| `refunds.refund` | Refund | ރީފަންޑް | needs_review | Refunds, GST report and import add-ons. |
| `refunds.refunded` | Refunded | ރީފަންޑްކުރެވުނު | needs_review | Refunds, GST report and import add-ons. |
| `refunds.restock` | Put the items back in stock | ތަކެތި ސްޓޮކަށް އަނބުރާ ލާ | needs_review | Refunds, GST report and import add-ons. |
| `refunds.restock_hint` | Turn off for spoiled or damaged items. | ހަލާކުވެފައިވާ ނުވަތަ ފަޅައިގެންފައިވާ ތަކެތި ނަމަ ނިއްވާލާ. | needs_review | Refunds, GST report and import add-ons. |
| `refunds.sold_left` | Sold {{sold}} · can refund {{left}} | ވިއްކި {{sold}} · ރީފަންޑްކުރެވޭނީ {{left}} | needs_review | Refunds, GST report and import add-ons. |
| `refunds.subtitle` | Choose what the customer returns. The money back includes its share of tax and service charge. | ކަސްޓަމަރު އަނބުރާ ދޭ ތަކެތި ހޮވާ. އަނބުރާ ދޭ ފައިސާގައި ޓެކްސާއި ސަރވިސް ޗާޖުގެ ބައި ހިމެނޭ. | needs_review | Refunds, GST report and import add-ons. |
| `refunds.title` | Refunds | ރީފަންޑްތައް | needs_review | Refunds, GST report and import add-ons. |
| `refunds.title_new` | Refund items | އައިޓަމް ރީފަންޑްކުރޭ | needs_review | Refunds, GST report and import add-ons. |
| `reports.columns.average` | Average per order | އޯޑަރަކަށް އެވްރެޖް | needs_review | Was "Average"; now says it is the average bill per order. |
| `reports.columns.cases` | Cases | ކޭސް | needs_review | New: shop store stock in cases. |
| `reports.columns.gross` | Gross | ގްރޮސް | needs_review | Loanword ގްރޮސް; alternative: ޖުމްލަ (ޑިސްކައުންޓް ކުރިން). |
| `reports.columns.gst_type` | Type | ބާވަތް | needs_review | Refunds, GST report and import add-ons. |
| `reports.columns.in_store` | In store | ސްޓޯރުގައި | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `reports.columns.including_gst` | Including GST | ޖީއެސްޓީއާއެކު | needs_review | GST types, TINs and credit notes. |
| `reports.columns.margin` | Margin | މާޖިން | needs_review | Loanword މާޖިން. Alternative: ފައިދާގެ މިންވަރު. |
| `reports.columns.net_sales` | Net sales | ސާފު ވިއްކުން | needs_review | Refunds, GST report and import add-ons. |
| `reports.columns.number` | Number | ނަންބަރު | needs_review | Refunds, GST report and import add-ons. |
| `reports.columns.on_rack` | On rack | ރެކުގައި | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `reports.columns.payee` | Paid to | ދެއްކީ | needs_review | Refunds, GST report and import add-ons. |
| `reports.columns.per_case` | Per case | ކޭހަކަށް | needs_review | New: shop store stock in cases. |
| `reports.columns.rack_alert_at` | Rack alert at | ރެކު އެލާޓް | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `reports.columns.rate` | Rate | ރޭޓް | needs_review | Refunds, GST report and import add-ons. |
| `reports.columns.reason` | Reason | ސަބަބު | needs_review | Refunds, GST report and import add-ons. |
| `reports.columns.reference` | Reference | ރެފަރެންސް | needs_review | Refunds, GST report and import add-ons. |
| `reports.columns.refunds` | Refunds | ރީފަންޑް | needs_review | Refunds, GST report and import add-ons. |
| `reports.columns.sale_number` | Bill | ބިލު | needs_review | Refunds, GST report and import add-ons. |
| `reports.columns.store_alert_at` | Store alert at | ސްޓޯރު އެލާޓް | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `reports.columns.supply` | Supply type | ސަޕްލައި ބާވަތް | needs_review | GST types, TINs and credit notes. |
| `reports.columns.tax_number` | TIN | TIN | needs_review | Refunds, GST report and import add-ons. |
| `reports.columns.taxable` | Taxable value | ޓެކްސް ނަގާ އަގު | needs_review | Refunds, GST report and import add-ons. |
| `reports.descriptions.gst` | Output tax on sales, invoices and service charge by rate, less refunds; input tax from expense and purchase bills; and the GST to pay. | ވިއްކުމާއި އިންވޮއިސް އަދި ސަރވިސް ޗާޖުގެ އައުޓްޕުޓް ޓެކްސް ރޭޓާ ގުޅިގެން، ރީފަންޑް އުނިކޮށް؛ ޚަރަދާއި ގަތުމުގެ ބިލުތަކުގެ އިންޕުޓް ޓެކްސް؛ އަދި ދައްކަންޖެހޭ ޖީއެސްޓީ. | needs_review | Refunds, GST report and import add-ons. |
| `reports.descriptions.gst-purchases` | Every expense and purchase bill with GST on it (input tax). | ޖީއެސްޓީ ހިމެނޭ ކޮންމެ ޚަރަދެއްގެ އަދި ގަތުމެއްގެ ބިލެއް (އިންޕުޓް ޓެކްސް). | needs_review | Refunds, GST report and import add-ons. |
| `reports.descriptions.gst-sales` | Every bill, invoice and refund with its taxable value and GST, with the customer's TIN. | ކޮންމެ ބިލެއް، އިންވޮއިހެއް އަދި ރީފަންޑެއް، ޓެކްސް ނަގާ އަގު، ޖީއެސްޓީ އަދި ކަސްޓަމަރުގެ TIN އާއެކު. | needs_review | Refunds, GST report and import add-ons. |
| `reports.descriptions.refunds` | Money given back to customers, by refund date. | ކަސްޓަމަރުންނަށް އަނބުރާ ދިން ފައިސާ، ރީފަންޑްކުރި ތާރީޚާ ގުޅިގެން. | needs_review | Refunds, GST report and import add-ons. |
| `reports.export_csv` | Export CSV | CSV އެކްސްޕޯޓްކުރޭ | needs_review | ސީއެސްވީ transliteration. |
| `reports.gst_note` | Use these figures to fill your MIRA GST return (MIRA 205, or 206 for tourism GST). Only enter input tax from proper tax invoices. Check the figures with your accountant before filing. | މި އަދަދުތައް ބޭނުންކޮށްގެން MIRA ގެ ޖީއެސްޓީ ރިޓާން ފުރުއްވާ (MIRA 205، ނުވަތަ ޓޫރިޒަމް ޖީއެސްޓީއަށް 206). އިންޕުޓް ޓެކްސް ލިޔުއްވާނީ ރަނގަޅު ޓެކްސް އިންވޮއިހުން އެކަނި. ހުށަހެޅުމުގެ ކުރިން އެކައުންޓެންޓަކާ ބައްލަވާލައްވާ. | needs_review | Refunds, GST report and import add-ons. |
| `reports.gst_types.input` | Input tax | އިންޕުޓް ޓެކްސް | needs_review | Refunds, GST report and import add-ons. |
| `reports.gst_types.output` | Output tax | އައުޓްޕުޓް ޓެކްސް | needs_review | Refunds, GST report and import add-ons. |
| `reports.last_month` | Last month | ފާއިތުވި މަސް | needs_review | Refunds, GST report and import add-ons. |
| `reports.last_quarter` | Last quarter | ފާއިތުވި ކުއާޓަރ | needs_review | Refunds, GST report and import add-ons. |
| `reports.rows_count_other` | {{count}} rows | {{count}} ރޯ | needs_review | Loanword ރޯ (row). Dhivehi has no plural inflection after numerals; alternative: {{count}} ލައިން. |
| `reports.sources.expenses` | Expenses | ޚަރަދުތައް | needs_review | Refunds, GST report and import add-ons. |
| `reports.sources.purchases` | Purchases | ގަތުން | needs_review | Refunds, GST report and import add-ons. |
| `reports.sources.refunds` | Refunds | ރީފަންޑް | needs_review | Refunds, GST report and import add-ons. |
| `reports.sources.service_charge` | Service charge | ސަރވިސް ޗާޖު | needs_review | Refunds, GST report and import add-ons. |
| `reports.summary.cogs` | Cost of goods | ވިއްކި ތަކެތީގެ ކޮސްޓް | needs_review | Cost of goods: ވިއްކި ތަކެތީގެ ކޮސްޓް. Confirm with accountant. |
| `reports.summary.exemptSupplies` | Exempt sales | އިސްތިސްނާ ވިއްކުން | needs_review | GST types, TINs and credit notes. |
| `reports.summary.grossProfit` | Gross profit | ގްރޮސް ފައިދާ | needs_review | ގްރޮސް ފައިދާ (mixed loanword). Alternative: ޚަރަދު ކުރިން ފައިދާ. |
| `reports.summary.gstPayable` | GST to pay | ދައްކަންޖެހޭ ޖީއެސްޓީ | needs_review | Refunds, GST report and import add-ons. |
| `reports.summary.inputTax` | Input tax | އިންޕުޓް ޓެކްސް | needs_review | Refunds, GST report and import add-ons. |
| `reports.summary.netProfit` | Net profit | ނެޓް ފައިދާ | needs_review | ނެޓް ފައިދާ. Alternative: ޞާފު ފައިދާ. |
| `reports.summary.outputTax` | Output tax | އައުޓްޕުޓް ޓެކްސް | needs_review | Refunds, GST report and import add-ons. |
| `reports.summary.refunds` | Refunded | ރީފަންޑްކުރެވުނު | needs_review | Refunds, GST report and import add-ons. |
| `reports.summary.taxableSupplies` | Standard-rated sales | އާންމު ރޭޓުގެ ވިއްކުން | needs_review | Refunds, GST report and import add-ons. |
| `reports.summary.zeroRatedSupplies` | Zero-rated sales | ޒީރޯ ރޭޓް ވިއްކުން | needs_review | Refunds, GST report and import add-ons. |
| `reports.supply_types.exempt` | Exempt | އިސްތިސްނާ | needs_review | GST types, TINs and credit notes. |
| `reports.supply_types.standard` | Standard-rated | އާންމު ރޭޓް | needs_review | GST types, TINs and credit notes. |
| `reports.supply_types.zero_rated` | Zero-rated | ޒީރޯ ރޭޓް | needs_review | GST types, TINs and credit notes. |
| `reports.this_month` | This month | މި މަސް | needs_review | Refunds, GST report and import add-ons. |
| `reports.types.costing` | Recipe costing | ރެސިޕީގެ ޚަރަދު | needs_review | Recipe costing as ރެސިޕީގެ ޚަރަދު. Existing addons.names.ingredient_costing uses ތަކެތީގެ ޚަރަދު ހިސާބުކުރުން. Note: report columns use loanword ކޮސްޓް for cost of goods while ޚަރަދު is reserved for expenses — confirm this split. |
| `reports.types.gst` | GST return summary | ޖީއެސްޓީ ރިޓާންގެ ޚުލާޞާ | needs_review | Refunds, GST report and import add-ons. |
| `reports.types.gst-purchases` | GST purchases list (input tax) | ޖީއެސްޓީ ގަތުމުގެ ލިސްޓު (އިންޕުޓް ޓެކްސް) | needs_review | Refunds, GST report and import add-ons. |
| `reports.types.gst-sales` | GST sales list (output tax) | ޖީއެސްޓީ ވިއްކުމުގެ ލިސްޓު (އައުޓްޕުޓް ޓެކްސް) | needs_review | Refunds, GST report and import add-ons. |
| `reports.types.profit` | Profit & loss | ފައިދާއާއި ގެއްލުން | needs_review | Profit & loss: ފައިދާއާއި ގެއްލުން — standard phrase, but please confirm. |
| `reports.types.rack-low` | Low on rack | ރެކުގައި މަދު | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `reports.types.refunds` | Refunds | ރީފަންޑްތައް | needs_review | Refunds, GST report and import add-ons. |
| `reports.types.store-stock` | Store stock | ސްޓޯރު ސްޓޮކް | needs_review | New: shops — rack (ރެކު) vs store (ސްޓޯރު) stock. |
| `review.comment` | Tell us more (optional) | އިތުރަށް ކިޔައިދެއްވާ (ބޭނުންނަމަ) | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `review.comment_placeholder` | What do you like? What should we improve? | ކަމުދާ ކަމަކީ ކޮބާ؟ ރަނގަޅު ކުރަންޖެހޭ ކަމަކީ ކޮބާ؟ | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `review.later` | Later | ފަހުން | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `review.pick_stars` | Choose 1 to 5 stars | 1 އިން 5 އަށް ތަރި ޚިޔާރުކުރައްވާ | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `review.send` | Send review | ރިވިއު ފޮނުވާ | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `review.star_n_one` | {{count}} star | {{count}} ތަރި | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `review.star_n_other` | {{count}} stars | {{count}} ތަރި | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `review.stars_label` | Your rating | ތިބާގެ ރޭޓިންގ | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `review.subtitle` | Your review helps us make it better. | ތިބާގެ ރިވިއުއިން މިއަށް ރަނގަޅު ކުރަން އެހީވޭ. | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `review.thanks` | Thank you for your review! | ރިވިއު ދެއްވީތީ ޝުކުރިއްޔާ! | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `review.title` | How do you like {{app}}? | {{app}} ކިހިނެއް؟ | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `review.word_1` | Poor | ނުބައި | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `review.word_2` | Fair | މަދުން | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `review.word_3` | Good | ރަނގަޅު | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `review.word_4` | Very good | ވަރަށް ރަނގަޅު | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `review.word_5` | Excellent | މޮޅު | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `review.write` | Write a review | ރިވިއުއެއް ލިޔުއްވާ | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `roles.system_desc_retail.business_admin` | Full control of the shop. | ފިހާރައިގެ ފުރިހަމަ ކޮންޓްރޯލް. | needs_review | New/updated: shops on the platform. |
| `roles.system_desc_retail.cashier` | Sells at the counter, checks stock, serves customers and makes quotations and invoices. | ކައުންޓަރުގައި ވިއްކައި، ސްޓޮކް ބަލައި، ކަސްޓަމަރުންނަށް ޚިދުމަތްދީ، ކޯޓޭޝަނާއި އިންވޮއިސް ހަދާ. | needs_review | New/updated: shops on the platform. |
| `roles.system_retail.business_admin` | Owner | ވެރިފަރާތް | needs_review | New/updated: shops on the platform. |
| `roles.system_retail.cashier` | Cashier / Salesperson | ކޭޝިއަރ / ވިއްކާ މީހާ | needs_review | New/updated: shops on the platform. |
| `settings.hints.branding` | Your company stamp and whether documents show the stamp and signatures. | ކުންފުނީގެ ތައްގަނޑާއި، ލިޔެކިޔުންތަކުގައި ތައްގަނޑާއި ސޮއި ދައްކާނެ ގޮތް. | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `settings.hints.pos` | How the point of sale behaves. | ޕޮއިންޓް އޮފް ސޭލް ހިނގާނެ ގޮތް. | needs_review | 'Point of sale' transliterated ޕޮއިންޓް އޮފް ސޭލް. Alternative: ވިއްކާ ސިސްޓަމް. |
| `settings.loyalty.points_per_unit` | Points per 1 currency unit spent | ޚަރަދުކުރާ ކޮންމެ 1 ފައިސާ ޔުނިޓަކަށް ލިބޭ ޕޮއިންޓް | needs_review | Long phrasing; check clarity. |
| `settings.payment_details` | Payment details | ފައިސާ ދައްކާނެ ގޮތް | needs_review | New: Gravity (quotation & invoice generator). |
| `settings.payment_details_hint` | Bank, account name and number, or other ways to pay. Printed on the document. | ބޭންކް، އެކައުންޓްގެ ނަމާއި ނަންބަރު، ނުވަތަ ފައިސާ ދެއްކޭނެ އެހެން ގޮތްތައް. ޑޮކިއުމަންޓުގައި ޕްރިންޓްވާނެ. | needs_review | New: Gravity (quotation & invoice generator). |
| `settings.pos.allow_negative_stock` | Allow selling when out of stock | ސްޓޮކް ނެތްއިރުވެސް ވިއްކުމުގެ ހުއްދަ | needs_review | Check phrasing: ސްޓޮކް ނެތްއިރުވެސް ވިއްކުމުގެ ހުއްދަ. |
| `settings.pos.send_to_kitchen_hint` | New orders create kitchen tickets automatically. Turn off if there is no kitchen (e.g. a juice or coffee counter): the Kitchen screen is then hidden. | އައު އޯޑަރުތައް ބަދިގެއަށް އޮޓޮމެޓިކުން ފޮނުވޭނެ. ބަދިގެއެއް ނެތްނަމަ (މިސާލަކަށް ޖޫސް ނުވަތަ ކޮފީ ކައުންޓަރ) ބަންދުކުރައްވާ: ދެން ބަދިގޭ ސްކްރީން ނުފެންނާނެ. | needs_review | POS settings: takeaway only / no kitchen (new). |
| `settings.pos.takeaway_only` | Takeaway only | ހަމައެކަނި ޓޭކްއެވޭ | needs_review | POS settings: takeaway only / no kitchen (new). |
| `settings.pos.takeaway_only_hint` | No dine-in and no tables: every sale is takeaway (or delivery). | ތިބެގެން ކެއުމެއް އަދި މޭޒެއް ނެތް: ހުރިހާ ވިއްކުމަކީ ޓޭކްއެވޭ (ނުވަތަ ޑެލިވަރީ). | needs_review | POS settings: takeaway only / no kitchen (new). |
| `settings.tabs.branding` | Stamp & signature | ތައްގަނޑާއި ސޮއި | needs_review | New: stamp and signature on documents. ތައްގަނޑު = stamp/seal; ސޮއި = signature. |
| `settings.viber_phone` | Viber number | ވައިބަރ ނަންބަރު | needs_review | Business Viber number on quotations and invoices (new). |
| `settings.viber_phone_hint` | Printed on quotations and invoices so customers can reach you on Viber. | ކޯޓޭޝަނާއި އިންވޮއިސްގައި ޗާޕުކުރެވޭނެ، ކަސްޓަމަރުންނަށް ވައިބަރުން ގުޅުމަށް. | needs_review | Business Viber number on quotations and invoices (new). |
| `staff.active_hint` | Inactive staff are left off new salary sheets and the rota. | އިންއެކްޓިވް ސްޓާފުން އާ މުސާރަ ޝީޓްތަކާއި ރޯސްޓަރުގައި ނުހިމެނޭނެ. | needs_review | Inactive = އިންއެކްޓިވް as in users.account_active_hint; common.inactive uses ހަރަކާތްތެރި ނޫން. |
| `staff.add_missing_staff` | Add missing staff | ނެތް ސްޓާފުން އިތުރުކުރޭ | needs_review | "Missing" = not yet on the sheet; ނެތް ސްޓާފުން may read as "absent staff". Alternative: ހިމެނިފައިނުވާ ސްޓާފުން. |
| `staff.add_shift` | Add shift | ޝިފްޓު އިތުރުކުރޭ | needs_review | Plain translation using existing app terms. |
| `staff.add_staff` | Add staff | ސްޓާފު އިތުރުކުރޭ | needs_review | Plain translation using existing app terms. |
| `staff.add_to_expenses` | Add to expenses as “Salaries” | “މުސާރަ” ގެ ގޮތުގައި ޚަރަދުތަކަށް އިތުރުކުރޭ | needs_review | Plain translation using existing app terms. |
| `staff.add_to_expenses_hint` | Records the total net pay as one expense for this month. | ޖުމްލަ ނެޓް މުސާރަ، މި މަހުގެ އެއް ޚަރަދެއްގެ ގޮތުގައި ރެކޯޑުކުރާނެ. | needs_review | Plain translation using existing app terms. |
| `staff.approved_by` | Approved by | އެޕްރޫވްކުރީ | needs_review | Alternative: ހުއްދަދިނީ. |
| `staff.basic_salary` | Basic salary (monthly) | ބޭސިކް މުސާރަ (މަހަކަށް) | needs_review | "Basic" = ބޭސިކް (loanword common on payslips). Alternative: އަސާސީ މުސާރަ. |
| `staff.basic_salary_hint` | Used as the starting amount on each new salary sheet. | ކޮންމެ އާ މުސާރަ ޝީޓެއްގައި ފުރަތަމަ ލިޔެވޭނީ މި އަދަދު. | needs_review | Plain translation using existing app terms. |
| `staff.col_advance` | Advance | އެޑްވާންސް | needs_review | Plain translation using existing app terms. |
| `staff.col_allowances` | Allowances | އެލަވަންސް | needs_review | Plain translation using existing app terms. |
| `staff.col_basic` | Basic | ބޭސިކް | needs_review | Alternative: އަސާސީ. |
| `staff.col_deductions` | Deductions | ކެނޑުން | needs_review | ކެނޑުން = deductions. Alternative: އުނިކުރުންތައް. |
| `staff.col_net` | Net pay | ނެޓް މުސާރަ | needs_review | Net pay = ނެޓް މުސާރަ (cf. reports.summary.netProfit ނެޓް ފައިދާ). Alternative: ލިބޭ މުސާރަ. |
| `staff.col_overtime` | Overtime | އޯވަޓައިމް | needs_review | Plain translation using existing app terms. |
| `staff.colour` | Colour | ކުލަ | needs_review | Plain translation using existing app terms. |
| `staff.colours.amber` | Yellow | ރީނދޫ | needs_review | Yellow = ރީނދޫ. |
| `staff.colours.emerald` | Green | ފެހި | needs_review | Plain translation using existing app terms. |
| `staff.colours.rose` | Red | ރަތް | needs_review | Plain translation using existing app terms. |
| `staff.colours.sky` | Blue | ނޫ | needs_review | Plain translation using existing app terms. |
| `staff.colours.slate` | Grey | އަޅި | needs_review | Grey = އަޅި(ކުލަ). Alternative: ގްރޭ. |
| `staff.colours.violet` | Purple | ދަނބު | needs_review | Purple = ދަނބު(ކުލަ). Alternative: ވައިލެޓް / ޕާޕަލް. |
| `staff.copied_one` | Copied {{count}} entry from last week | ވޭތުވެދިޔަ ހަފްތާއިން {{count}} އެންޓްރީ ކޮޕީކުރެވިއްޖެ | needs_review | Entry = އެންޓްރީ (loanword). No plural inflection. |
| `staff.copied_other` | Copied {{count}} entries from last week | ވޭތުވެދިޔަ ހަފްތާއިން {{count}} އެންޓްރީ ކޮޕީކުރެވިއްޖެ | needs_review | Same as _one. |
| `staff.copy_last_week` | Copy last week | ވޭތުވެދިޔަ ހަފްތާ ކޮޕީކުރޭ | needs_review | Plain translation using existing app terms. |
| `staff.copy_last_week_body` | This week will be replaced with a copy of last week’s rota. | މި ހަފްތާގެ ބަދަލުގައި ވޭތުވެދިޔަ ހަފްތާގެ ރޯސްޓަރުގެ ކޮޕީއެއް ލެވޭނެ. | needs_review | Plain translation using existing app terms. |
| `staff.create_sheet` | Create sheet | ޝީޓް ހަދާ | needs_review | Plain translation using existing app terms. |
| `staff.day_off` | Off | އޯފް | needs_review | "Off" = day off, written as loanword އޯފް (common in workplaces). Alternative: ބަންދު / ބަންދު ދުވަސް. |
| `staff.delete_sheet` | Delete sheet | ޝީޓް ޑިލީޓްކުރޭ | needs_review | Delete = ޑިލީޓް as in common.delete (perm.* uses ފޮހެލާ). |
| `staff.delete_sheet_body` | This draft salary sheet will be deleted. | މި ޑްރާފްޓް މުސާރަ ޝީޓް ޑިލީޓްކުރެވޭނެ. | needs_review | Plain translation using existing app terms. |
| `staff.download_payslip` | Download payslip PDF for {{name}} | {{name}} ގެ މުސާރަ ސްލިޕް PDF ޑައުންލޯޑްކުރޭ | needs_review | New: individual payslips. ސްލިޕް = slip. |
| `staff.earnings` | Earnings | ލިބޭ ފައިސާ | needs_review | New: individual payslips. ސްލިޕް = slip. |
| `staff.edit_shift` | Edit shift | ޝިފްޓު ބަދަލުކުރޭ | needs_review | Plain translation using existing app terms. |
| `staff.edit_staff` | Edit staff | ސްޓާފު ބަދަލުކުރޭ | needs_review | Plain translation using existing app terms. |
| `staff.employee_signature` | Employee signature | މުވައްޒަފުގެ ސޮއި | needs_review | New: individual payslips. ސްލިޕް = slip. |
| `staff.end_time` | Ends | ނިމޭ ގަޑި | needs_review | Literal "end time". |
| `staff.finalize` | Finalize | ފައިނަލްކުރޭ | needs_review | Plain translation using existing app terms. |
| `staff.finalize_body` | Finalizing locks the sheet. You can reopen it later if something needs correcting. | ފައިނަލްކުރުމުން ޝީޓް ލޮކްވާނެ. އިސްލާހުކުރަން ޖެހިއްޖެނަމަ ފަހުން އަލުން ހުޅުވިދާނެ. | needs_review | Lock = ލޮކް (loanword). |
| `staff.finalized_hint` | This sheet is finalized and locked. | މި ޝީޓް ފައިނަލްކޮށް ލޮކްކޮށްފައި. | needs_review | Plain translation using existing app terms. |
| `staff.finalized_toast` | Salary sheet finalized | މުސާރަ ޝީޓް ފައިނަލްކުރެވިއްޖެ | needs_review | Plain translation using existing app terms. |
| `staff.finalized_with_expense` | This sheet is finalized and locked. The total was added to expenses as Salaries. | މި ޝީޓް ފައިނަލްކޮށް ލޮކްކޮށްފައި. ޖުމްލަ އަދަދު މުސާރައިގެ ގޮތުގައި ޚަރަދުތަކަށް އިތުރުކުރެވިފައި. | needs_review | Plain translation using existing app terms. |
| `staff.gross_pay` | Gross pay | ޖުމްލަ މުސާރަ | needs_review | New: individual payslips. ސްލިޕް = slip. |
| `staff.leave` | Leave | ޗުއްޓީ | needs_review | ޗުއްޓީ = leave (holiday/sick). |
| `staff.month` | Month | މަސް | needs_review | Plain translation using existing app terms. |
| `staff.net_formula` | Net pay = basic + allowances + overtime − deductions − advance. | ނެޓް މުސާރަ = ބޭސިކް + އެލަވަންސް + އޯވަޓައިމް − ކެނޑުން − އެޑްވާންސް. | needs_review | Plain translation using existing app terms. |
| `staff.new_sheet` | New salary sheet | އާ މުސާރަ ޝީޓެއް | needs_review | Plain translation using existing app terms. |
| `staff.new_sheet_hint` | The sheet starts with every active staff member and their basic salary. You can change the amounts before finalizing. | ޝީޓް ފެށޭނީ ހުރިހާ އެކްޓިވް ސްޓާފުންނާއި އެމީހުންގެ ބޭސިކް މުސާރައާއެކު. ފައިނަލްކުރުމުގެ ކުރިން އަދަދުތައް ބަދަލުކުރެވޭނެ. | needs_review | Plain translation using existing app terms. |
| `staff.next_week` | Next week | އަންނަ ހަފްތާ | needs_review | Plain translation using existing app terms. |
| `staff.no_sheets` | No salary sheets yet | އަދި މުސާރަ ޝީޓެއް ނެތް | needs_review | Plain translation using existing app terms. |
| `staff.no_sheets_hint` | Create the first sheet for this month. | މި މަހުގެ ފުރަތަމަ ޝީޓް ހަދާ. | needs_review | Plain translation using existing app terms. |
| `staff.no_shifts` | No shifts yet | އަދި ޝިފްޓެއް ނެތް | needs_review | Plain translation using existing app terms. |
| `staff.no_shifts_hint` | Add shifts (e.g. Morning, Evening) in the Shifts tab to assign them here. | މިތާނގައި ޝިފްޓު ދިނުމަށް، ޝިފްޓުތައް ޓެބުގައި ޝިފްޓުތައް (މިސާލަކަށް: ހެނދުނު، ހަވީރު) އިތުރުކުރޭ. | needs_review | Tab name must match staff.tab_shifts; examples match preset_morning/evening. |
| `staff.no_shifts_presets` | Start with a common shift, or add your own. | އާންމު ޝިފްޓަކުން ފަށާ، ނުވަތަ އަމިއްލަ ޝިފްޓެއް އިތުރުކުރޭ. | needs_review | Plain translation using existing app terms. |
| `staff.no_staff` | No staff yet | އަދި ސްޓާފުން ނެތް | needs_review | Plain translation using existing app terms. |
| `staff.no_staff_hint` | Add the people who work here to make salary sheets and the duty rota. | މުސާރަ ޝީޓާއި ޑިއުޓީ ރޯސްޓަރު ހެދުމަށް، މިތާ މަސައްކަތްކުރާ މީހުން އިތުރުކުރޭ. | needs_review | Plain translation using existing app terms. |
| `staff.payroll_subtitle` | Monthly salaries for your staff: basic pay, allowances, overtime, deductions and advances. | ސްޓާފުންގެ މަހު މުސާރަ: ބޭސިކް މުސާރަ، އެލަވަންސް، އޯވަޓައިމް، ކެނޑުންތަކާއި އެޑްވާންސް. | needs_review | Plain translation using existing app terms. |
| `staff.payroll_title` | Salary sheets | މުސާރަ ޝީޓްތައް | needs_review | Plain translation using existing app terms. |
| `staff.payslip` | Payslip | މުސާރަ ސްލިޕް | needs_review | New: individual payslips. ސްލިޕް = slip. |
| `staff.position` | Position | މަޤާމު | needs_review | މަޤާމު = job position/post. |
| `staff.position_placeholder` | e.g. Chef, Waiter, Cashier | މިސާލަކަށް: ޝެފް، ވެއިޓަރު، ކޭޝިއަރު | needs_review | Plain translation using existing app terms. |
| `staff.prepared_by` | Prepared by | ތައްޔާރުކުރީ | needs_review | Print label; "prepared by" = ތައްޔާރުކުރީ. |
| `staff.preset_evening` | Evening | ހަވީރު | needs_review | Plain translation using existing app terms. |
| `staff.preset_morning` | Morning | ހެނދުނު | needs_review | Plain translation using existing app terms. |
| `staff.preset_split` | Lunch | މެންދުރު | needs_review | English label is "Lunch"; rendered as މެންދުރު (midday). |
| `staff.prev_week` | Previous week | ކުރީ ހަފްތާ | needs_review | Alternative: ފާއިތުވި ހަފްތާ. |
| `staff.print_payslip` | Print payslip for {{name}} | {{name}} ގެ މުސާރަ ސްލިޕް ޕްރިންޓްކުރޭ | needs_review | New: individual payslips. ސްލިޕް = slip. |
| `staff.remove_body` | {{name}} will be removed from the staff list. Past salary sheets keep their records. | {{name}} ސްޓާފުންގެ ލިސްޓުން ނަގާލެވޭނެ. ކުރީގެ މުސާރަ ޝީޓްތަކުގެ ރެކޯޑުތައް ބާކީ ހުންނާނެ. | needs_review | Plain translation using existing app terms. |
| `staff.remove_from_sheet` | Remove from this sheet | މި ޝީޓުން ނަގާލާ | needs_review | Plain translation using existing app terms. |
| `staff.remove_shift` | Delete shift? | ޝިފްޓު ޑިލީޓްކުރަންތަ؟ | needs_review | Plain translation using existing app terms. |
| `staff.remove_shift_body` | “{{name}}” will be deleted and removed from every day it is used in the rota. | “{{name}}” ޑިލީޓްކުރެވި، ރޯސްޓަރުގައި ބޭނުންކޮށްފައިވާ ހުރިހާ ދުވަހަކުން ނަގާލެވޭނެ. | needs_review | Plain translation using existing app terms. |
| `staff.remove_title` | Remove staff member? | ސްޓާފު ނަގާލަންތަ؟ | needs_review | Plain translation using existing app terms. |
| `staff.reopen` | Reopen | އަލުން ހުޅުވާ | needs_review | Plain translation using existing app terms. |
| `staff.reopen_body` | The sheet becomes editable again. | ޝީޓް އަލުން ބަދަލުކުރެވޭނެ. | needs_review | Plain translation using existing app terms. |
| `staff.reopen_with_expense` | The sheet becomes editable again and the Salaries expense added for it is removed, so it is not counted twice. | ޝީޓް އަލުން ބަދަލުކުރެވޭނެ، އަދި މީގެ ސަބަބުން އިތުރުކުރި މުސާރައިގެ ޚަރަދު ފޮހެލެވޭނެ، ދެފަހަރު ނުގުނޭތޯ. | needs_review | Check flow of the final clause (ދެފަހަރު ނުގުނޭތޯ = so it is not counted twice). |
| `staff.rota_no_staff_hint` | Add staff in the Staff tab, then set their shifts here. | ސްޓާފުން ޓެބުގައި ސްޓާފުން އިތުރުކޮށް، ދެން މިތާނގައި އެމީހުންގެ ޝިފްޓުތައް ކަނޑައަޅާ. | needs_review | Tab names must match staff.tab_staff. |
| `staff.rota_subtitle` | Who works which shift each day of the week. | ހަފްތާގެ ކޮންމެ ދުވަހަކު ކޮން ޝިފްޓެއްގައި ކާކު މަސައްކަތްކުރާނެ. | needs_review | Plain translation using existing app terms. |
| `staff.rota_title` | Duty rota | ޑިއުޓީ ރޯސްޓަރު | needs_review | Plain translation using existing app terms. |
| `staff.salary_sheet` | Salary sheet | މުސާރަ ޝީޓް | needs_review | Plain translation using existing app terms. |
| `staff.sheet_empty` | No staff on this sheet. Use “Add missing staff”. | މި ޝީޓުގައި ސްޓާފުން ނެތް. “ނެތް ސްޓާފުން އިތުރުކުރޭ” ބޭނުންކުރޭ. | needs_review | Quoted button label must match staff.add_missing_staff. |
| `staff.sheet_notes` | Notes for this month | މި މަހުގެ ނޯޓްސް | needs_review | Plain translation using existing app terms. |
| `staff.sheet_title` | Salary sheet — {{month}} | މުސާރަ ޝީޓް — {{month}} | needs_review | Plain translation using existing app terms. |
| `staff.sheets_hint` | One salary sheet per month. Finalize it when the salaries are paid. | ކޮންމެ މަހަކަށް އެއް މުސާރަ ޝީޓް. މުސާރަ ދީފައި ނިމުމުން ފައިނަލްކުރޭ. | needs_review | Plain translation using existing app terms. |
| `staff.shifts_hint` | Shift names and times used in the rota. | ރޯސްޓަރުގައި ބޭނުންކުރާ ޝިފްޓުތަކުގެ ނަމާއި ގަޑިތައް. | needs_review | Plain translation using existing app terms. |
| `staff.signature` | Signature | ސޮއި | needs_review | Plain translation using existing app terms. |
| `staff.staff_count_one` | {{count}} staff member | {{count}} ސްޓާފު | needs_review | Singular ސްޓާފު vs plural ސްޓާފުން. |
| `staff.staff_count_other` | {{count}} staff members | {{count}} ސްޓާފުން | needs_review | Plain translation using existing app terms. |
| `staff.staff_hint` | Everyone who works here. Staff do not need a login. | މިތާ މަސައްކަތްކުރާ ހުރިހާ މީހުން. ސްޓާފުންނަށް ލޮގިނެއް ނުބޭނުންވޭ. | needs_review | Plain translation using existing app terms. |
| `staff.staff_member` | Staff member | ސްޓާފު | needs_review | Alternative: މުވައްޒަފު (used in reports.*). |
| `staff.start_time` | Starts | ފަށާ ގަޑި | needs_review | Literal "start time". |
| `staff.status_draft` | Draft | ޑްރާފްޓް | needs_review | Plain translation using existing app terms. |
| `staff.status_finalized` | Finalized | ފައިނަލްކޮށްފައި | needs_review | Alternative: ނިންމާފައި. |
| `staff.tab_rota` | Rota | ރޯސްޓަރު | needs_review | Plain translation using existing app terms. |
| `staff.tab_sheets` | Salary sheets | މުސާރަ ޝީޓްތައް | needs_review | Plain translation using existing app terms. |
| `staff.tab_shifts` | Shifts | ޝިފްޓުތައް | needs_review | Plain translation using existing app terms. |
| `staff.tab_staff` | Staff | ސްޓާފުން | needs_review | Plain translation using existing app terms. |
| `staff.this_week` | This week | މި ހަފްތާ | needs_review | Plain translation using existing app terms. |
| `staff.total_deductions` | Total deductions | ޖުމްލަ ކެނޑުން | needs_review | New: individual payslips. ސްލިޕް = slip. |
| `staff.total_net_pay` | Total net pay | ޖުމްލަ ނެޓް މުސާރަ | needs_review | Plain translation using existing app terms. |
| `staff.unsaved` | You have unsaved changes. | ރައްކާނުކުރާ ބަދަލުތައް އެބަހުރި. | needs_review | Literal: "there are unsaved changes". |
| `status_labels.partly_refunded` | Partly refunded | ބައެއް ރީފަންޑްކުރެވިފައި | needs_review | Refunds, GST report and import add-ons. |
| `status_labels.refunded` | Refunded | ރީފަންޑްކުރެވިފައި | needs_review | Refunds, GST report and import add-ons. |
| `stock_check.empty_body` | Scan a barcode or type a name to check the stock instantly. | ސްޓޮކް ވަގުތުން ބެލުމަށް ބާކޯޑް ސްކޭން ކުރައްވާ ނުވަތަ ނަން ލިޔުއްވާ. | needs_review | New: retail shops (stock check, barcode). |
| `stock_check.empty_title` | Do we have it? | އެ އެއްޗެއް ހުރިތޯ؟ | needs_review | New: retail shops (stock check, barcode). |
| `stock_check.not_found` | No product found | އެ ތަކެތި ނުފެނުނު | needs_review | New: retail shops (stock check, barcode). |
| `stock_check.not_found_body` | Nothing matches “{{q}}”. | “{{q}}” އާ ގުޅޭ އެއްވެސް އެއްޗެއް ނެތް. | needs_review | New: retail shops (stock check, barcode). |
| `stock_check.placeholder` | Scan barcode or type product name… | ބާކޯޑް ސްކޭން ކުރައްވާ ނުވަތަ ތަކެއްޗުގެ ނަން ލިޔުއްވާ… | needs_review | New: retail shops (stock check, barcode). |
| `stock_check.status_in_stock` | In stock | ސްޓޮކުގައި ހުރި | needs_review | New: retail shops (stock check, barcode). |
| `stock_check.status_low` | Low stock | ސްޓޮކް މަދު | needs_review | New: retail shops (stock check, barcode). |
| `stock_check.status_out` | Out of stock | ސްޓޮކް ހުސް | needs_review | New: retail shops (stock check, barcode). |
| `stock_check.status_untracked` | Stock not tracked | ސްޓޮކް ނުބެލޭ | needs_review | New: retail shops (stock check, barcode). |
| `stock_check.subtitle` | Scan or type a product to see if it is in stock here and at your other outlets. | މި ފިހާރައާއި އެހެން އައުޓްލެޓްތަކުގައި އެއްޗެއް ހުރިތޯ ބެލުމަށް ސްކޭން ކުރައްވާ ނުވަތަ ނަން ލިޔުއްވާ. | needs_review | New: retail shops (stock check, barcode). |
| `stock_check.title` | Stock check | ސްޓޮކް ބެލުން | needs_review | New: retail shops (stock check, barcode). |
| `superadmin.business.addon_requests_one` | {{count}} add-on requested | {{count}} އެޑް-އޮނަށް އެދިފައި | needs_review | Dhivehi does not inflect after numbers; _one/_other identical. "Add-on" = އެޑް-އޮން as in superadmin.business.*. |
| `superadmin.business.addon_requests_other` | {{count}} add-ons requested | {{count}} އެޑް-އޮނަށް އެދިފައި | needs_review | Same as _one. |
| `superadmin.business.enable` | Enable | ހުޅުވާ | needs_review | Matches common.enabled (ހުޅުވިފައި). Alternative: އެނޭބަލްކުރޭ. |
| `superadmin.businesses.created` | Business created | ވިޔަފާރި ހެދިއްޖެ | needs_review | Updated: platform now includes shops. |
| `superadmin.businesses.subtitle` | All businesses on the platform: restaurants, cafés and shops. | ޕްލެޓްފޯމްގައިވާ ހުރިހާ ވިޔަފާރިތައް: ރެސްޓޯރަންޓް، ކެފޭ އަދި ފިހާރަތައް. | needs_review | Updated: platform now includes shops. |
| `superadmin.credentials.change_note` | The owner must choose their own password at the first sign-in. | ފުރަތަމަ ފަހަރު ލޮގިން ކުރާއިރު ވެރިފަރާތުން އަމިއްލަ ޕާސްވޯޑެއް ހަދަން ޖެހޭނެ. | needs_review | New: Super Admin gives owners their first password. |
| `superadmin.credentials.copied` | Copied — paste it into a message to the owner. | ކޮޕީ ކުރެވިއްޖެ — ވެރިފަރާތަށް ފޮނުވާ މެސެޖަކަށް ޕޭސްޓް ކުރައްވާ. | needs_review | New: Super Admin gives owners their first password. |
| `superadmin.credentials.copy` | Copy details | މަޢުލޫމާތު ކޮޕީ ކުރޭ | needs_review | New: Super Admin gives owners their first password. |
| `superadmin.credentials.copy_failed` | Could not copy. Please select and copy the details. | ކޮޕީ ނުކުރެވުނު. މަޢުލޫމާތު ސިލެކްޓްކޮށް ކޮޕީ ކުރައްވާ. | needs_review | New: Super Admin gives owners their first password. |
| `superadmin.credentials.first_password` | First password | ފުރަތަމަ ޕާސްވޯޑް | needs_review | New: Super Admin gives owners their first password. |
| `superadmin.credentials.first_password_hint` | Give this to the owner. They change it when they first sign in. | މިއީ ވެރިފަރާތަށް ދޭނެ ޕާސްވޯޑް. ފުރަތަމަ ލޮގިން ކުރާއިރު ބަދަލުކުރަން ޖެހޭނެ. | needs_review | New: Super Admin gives owners their first password. |
| `superadmin.credentials.generate` | Generate | އަލަށް ހަދާ | needs_review | New: Super Admin gives owners their first password. |
| `superadmin.credentials.login_link` | Sign-in link | ލޮގިން ލިންކް | needs_review | New: Super Admin gives owners their first password. |
| `superadmin.credentials.new_password` | New password | އައު ޕާސްވޯޑް | needs_review | New: Super Admin gives owners their first password. |
| `superadmin.credentials.open_business` | Open business | ވިޔަފާރި ހުޅުވާ | needs_review | New: Super Admin gives owners their first password. |
| `superadmin.credentials.set_password` | Set owner password | ވެރިފަރާތުގެ ޕާސްވޯޑް ހަދާ | needs_review | New: Super Admin gives owners their first password. |
| `superadmin.credentials.set_password_hint` | For an owner who forgot their password. They are signed out and must change it at the next sign-in. | ޕާސްވޯޑް ހަނދާން ނެތިފައިވާ ވެރިފަރާތަކަށް. އެފަރާތް ލޮގްއައުޓް ވެ، ދެން ލޮގިން ކުރާއިރު ބަދަލުކުރަން ޖެހޭނެ. | needs_review | New: Super Admin gives owners their first password. |
| `superadmin.credentials.title` | Sign-in details to give the owner | ވެރިފަރާތަށް ދޭންވީ ލޮގިން މަޢުލޫމާތު | needs_review | New: Super Admin gives owners their first password. |
| `superadmin.dashboard.mrr` | Monthly recurring revenue | މަހުން މަހަށް ލިބޭ އާމްދަނީ | needs_review | Financial term; confirm wording. |
| `superadmin.dashboard.retail` | Retail shops | ފިހާރަތައް | needs_review | New: retail shops (stock check, barcode). |
| `superadmin.dashboard.retail_hint` | Shops and supermarkets | ފިހާރަތަކާއި ސުޕަރމާކެޓްތައް | needs_review | New: retail shops (stock check, barcode). |
| `superadmin.mail.body` | Message | މެސެޖް | needs_review | New: Super Admin office mail. |
| `superadmin.mail.confirm_body_one` | It goes to {{count}} person now. | މިހާރު {{count}} މީހަކަށް ދާނެ. | needs_review | New: Super Admin office mail. |
| `superadmin.mail.confirm_body_other` | It goes to {{count}} people now. | މިހާރު {{count}} މީހުންނަށް ދާނެ. | needs_review | New: Super Admin office mail. |
| `superadmin.mail.confirm_title` | Send this email? | މި އީމެއިލް ފޮނުވަންތަ؟ | needs_review | New: Super Admin office mail. |
| `superadmin.mail.delivered` | {{sent}} of {{total}} sent | {{total}} ން {{sent}} ފޮނުވިއްޖެ | needs_review | New: Super Admin office mail. |
| `superadmin.mail.failed_toast_one` | {{count}} email could not be sent | {{count}} އީމެއިލް ނުފޮނުވުނު | needs_review | New: Super Admin office mail. |
| `superadmin.mail.failed_toast_other` | {{count}} emails could not be sent | {{count}} އީމެއިލް ނުފޮނުވުނު | needs_review | New: Super Admin office mail. |
| `superadmin.mail.history` | Sent emails | ފޮނުވި އީމެއިލްތައް | needs_review | New: Super Admin office mail. |
| `superadmin.mail.history_empty` | Nothing sent yet. | އަދި އެއްވެސް އީމެއިލެއް ނުފޮނުވޭ. | needs_review | New: Super Admin office mail. |
| `superadmin.mail.nav` | Mail | މެއިލް | needs_review | New: Super Admin office mail. |
| `superadmin.mail.nobody` | Nobody in this group right now. | މިހާރު މި ގްރޫޕުގައި އެއްވެސް މީހަކު ނެތް. | needs_review | New: Super Admin office mail. |
| `superadmin.mail.not_sent` | Not sent | ނުފޮނުވޭ | needs_review | New: Super Admin office mail. |
| `superadmin.mail.ok` | Sent | ފޮނުވިއްޖެ | needs_review | New: Super Admin office mail. |
| `superadmin.mail.ph_business` | Business or account name | ވިޔަފާރީގެ ނަން | needs_review | New: Super Admin office mail. |
| `superadmin.mail.ph_ends` | When the trial or plan ends | ޓްރަޔަލް ނުވަތަ ޕްލޭން ނިމޭ ވަގުތު | needs_review | New: Super Admin office mail. |
| `superadmin.mail.ph_link` | Link to the app | އެޕަށް ލިންކް | needs_review | New: Super Admin office mail. |
| `superadmin.mail.ph_name` | Owner name | ވެރިފަރާތުގެ ނަން | needs_review | New: Super Admin office mail. |
| `superadmin.mail.ph_price` | Monthly price | މަހު އަގު | needs_review | New: Super Admin office mail. |
| `superadmin.mail.ph_time_left` | Time left | ބާކީ ވަގުތު | needs_review | New: Super Admin office mail. |
| `superadmin.mail.placeholders_hint` | Filled in for each person: | ކޮންމެ މީހަކަށް ވަކިން ފުރިގެންދާނެ: | needs_review | New: Super Admin office mail. |
| `superadmin.mail.preview` | Preview | ޕްރިވިއު | needs_review | New: Super Admin office mail. |
| `superadmin.mail.preview_for` | As {{email}} will see it | {{email}} އަށް ފެންނާނެ ގޮތް | needs_review | New: Super Admin office mail. |
| `superadmin.mail.product_all` | Everyone | އެންމެންނަށް | needs_review | New: Super Admin office mail. |
| `superadmin.mail.product_fuel` | Fuel sheds | ތެޔޮ ފިހާރަތައް | needs_review | Theyo Fihaara in Super Admin; please check. |
| `superadmin.mail.product_gravity` | Gravity accounts | Gravity އެކައުންޓްތައް | needs_review | New: Super Admin office mail. |
| `superadmin.mail.product_pos` | POS businesses | POS ވިޔަފާރިތައް | needs_review | New: Super Admin office mail. |
| `superadmin.mail.recipients_one` | {{count}} person gets this | {{count}} މީހަކަށް މި ލިބޭނެ | needs_review | New: Super Admin office mail. |
| `superadmin.mail.recipients_other` | {{count}} people get this | {{count}} މީހުންނަށް މި ލިބޭނެ | needs_review | New: Super Admin office mail. |
| `superadmin.mail.search` | Search accounts | އެކައުންޓް ހޯދާ | needs_review | New: Super Admin office mail. |
| `superadmin.mail.seg_active` | Paying customers | ފައިސާ ދައްކާ ކަސްޓަމަރުން | needs_review | New: Super Admin office mail. |
| `superadmin.mail.seg_all` | All accounts | ހުރިހާ އެކައުންޓެއް | needs_review | New: Super Admin office mail. |
| `superadmin.mail.seg_expired` | Trial or plan ended | ޓްރަޔަލް ނުވަތަ ޕްލޭން ނިމިފައި | needs_review | New: Super Admin office mail. |
| `superadmin.mail.seg_selected` | Choose accounts | އެކައުންޓްތައް ހޮވާ | needs_review | New: Super Admin office mail. |
| `superadmin.mail.seg_trial_ending` | Trial ending soon | ޓްރަޔަލް ނިމެން ކައިރިވެފައި | needs_review | New: Super Admin office mail. |
| `superadmin.mail.seg_trialing` | On free trial | ހިލޭ ޓްރަޔަލްގައި | needs_review | New: Super Admin office mail. |
| `superadmin.mail.send` | Send email | އީމެއިލް ފޮނުވާ | needs_review | New: Super Admin office mail. |
| `superadmin.mail.send_to` | Send to | ފޮނުވާނީ | needs_review | New: Super Admin office mail. |
| `superadmin.mail.sent_toast_one` | Sent to {{count}} person | {{count}} މީހަކަށް ފޮނުވިއްޖެ | needs_review | New: Super Admin office mail. |
| `superadmin.mail.sent_toast_other` | Sent to {{count}} people | {{count}} މީހުންނަށް ފޮނުވިއްޖެ | needs_review | New: Super Admin office mail. |
| `superadmin.mail.subject` | Subject | މައުޟޫއު | needs_review | New: Super Admin office mail. |
| `superadmin.mail.subtitle` | Email your customers: trial reminders, notices or a message of your own. | ކަސްޓަމަރުންނަށް އީމެއިލް ފޮނުވާ: ޓްރަޔަލް ހަނދާންކޮށްދިނުން، ނޯޓިސް، ނުވަތަ ތިމާގެ މެސެޖެއް. | needs_review | New: Super Admin office mail. |
| `superadmin.mail.template` | Message | މެސެޖް | needs_review | New: Super Admin office mail. |
| `superadmin.mail.title` | Mail | މެއިލް | needs_review | New: Super Admin office mail. |
| `superadmin.mail.to` | To | ފޮނުވާ ފަރާތް | needs_review | New: Super Admin office mail. |
| `superadmin.mail.too_many` | At most {{max}} people per email. Choose a smaller group. | އެއް އީމެއިލެއް ފޮނުވޭނީ އެންމެ ގިނަވެގެން {{max}} މީހުންނަށް. ކުޑަ ގްރޫޕެއް ހޮވާ. | needs_review | New: Super Admin office mail. |
| `superadmin.mail.tpl_custom` | Write my own | ތިމާގެ މެސެޖެއް ލިޔުން | needs_review | New: Super Admin office mail. |
| `superadmin.mail.tpl_renewal` | Plan renewal reminder | ޕްލޭން އާކުރުމުގެ ހަނދާންކޮށްދިނުން | needs_review | New: Super Admin office mail. |
| `superadmin.mail.tpl_trial_ended` | Trial has ended | ޓްރަޔަލް ނިމިއްޖެ | needs_review | New: Super Admin office mail. |
| `superadmin.mail.tpl_trial_ending` | Trial ends soon | ޓްރަޔަލް ނިމެނީ | needs_review | New: Super Admin office mail. |
| `superadmin.mail.who` | Who | ކާކަށް | needs_review | New: Super Admin office mail. |
| `superadmin.mail.within_hours` | Ending within (hours) | ނިމޭނީ (ގަޑިއިރު) ތެރޭ | needs_review | New: Super Admin office mail. |
| `superadmin.nav.payments` | Payments | ފައިސާ ދެއްކުންތައް | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.nav.retail` | Retail shops | ފިހާރަތައް | needs_review | New: retail shops (stock check, barcode). |
| `superadmin.payments.approve` | Approve | ޤަބޫލުކުރޭ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.approve_body_one` | Confirm that {{amount}} from {{name}} is in the bank. Their plan is activated for {{count}} month. | {{name}} ގެ ފަރާތުން {{amount}} ބޭންކަށް ލިބިފައިވާކަން ކަށަވަރުކުރޭ. އެ ފަރާތުގެ ޕްލޭން {{count}} މަހަށް އެކްޓިވް ކުރެވޭނެ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.approve_body_other` | Confirm that {{amount}} from {{name}} is in the bank. Their plan is activated for {{count}} months. | {{name}} ގެ ފަރާތުން {{amount}} ބޭންކަށް ލިބިފައިވާކަން ކަށަވަރުކުރޭ. އެ ފަރާތުގެ ޕްލޭން {{count}} މަހަށް އެކްޓިވް ކުރެވޭނެ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.approve_title` | Approve this payment? | މި ފައިސާ ދެއްކުން ޤަބޫލުކުރަންތަ؟ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.approved_toast` | Payment approved — the business is active. | ފައިސާ ދެއްކުން ޤަބޫލުކުރެވިއްޖެ — ވިޔަފާރި އެކްޓިވް ކުރެވިއްޖެ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.business` | Business | ވިޔަފާރި | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.count_month` | Payments this month | މި މަހުގެ ފައިސާ ދެއްކުންތައް | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.inbox_nav` | Payments to approve | ބައްލަވަންޖެހޭ ފައިސާ | needs_review | Super Admin phone app: payments to approve (new). |
| `superadmin.payments.inbox_subtitle` | Every transfer slip waiting for review, from all projects. Check the slip, then approve or reject. | ހުރިހާ ޕްރޮޖެކްޓަކުން ބައްލަވަން ބާކީ ހުރި ޓްރާންސްފަރ ސްލިޕްތައް. ސްލިޕް ބައްލަވާފައި، ގަބޫލު ނުވަތަ ރިޖެކްޓް ކުރައްވާ. | needs_review | Super Admin phone app: payments to approve (new). |
| `superadmin.payments.inbox_title` | Payments to approve | ބައްލަވަންޖެހޭ ފައިސާ | needs_review | Super Admin phone app: payments to approve (new). |
| `superadmin.payments.method` | Method | ފައިސާ ދެއްކި ގޮތް | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.method_bank_transfer` | Bank transfer | ބޭންކް ޓްރާންސްފަރ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.method_card` | Card | ކާޑު | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.method_cash` | Cash | ކޭޝް | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.method_other` | Other | އެހެނިހެން | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.none` | No payments here. | މިތާ އެއްވެސް ފައިސާ ދެއްކުމެއް ނެތް. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.received_month` | Received this month | މި މަހު ލިބުނު | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.record` | Record payment | ފައިސާ ދެއްކުން ރެކޯޑްކުރޭ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.record_hint` | For payments taken by the team (cash, card). The plan is extended straight away. | ޓީމުން ނަގާ ފައިސާއަށް (ކޭޝް، ކާޑު). ޕްލޭން އެވަގުތުން ދިގުކުރެވޭނެ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.recorded_toast` | Payment recorded and plan extended. | ފައިސާ ދެއްކުން ރެކޯޑްކޮށް ޕްލޭން ދިގުކުރެވިއްޖެ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.reject` | Reject | ރުއްދުކުރޭ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.reject_reason` | Reason | ސަބަބު | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.reject_reason_hint` | The business owner sees this, e.g. "Amount not received" or "Slip is not readable". | މި ސަބަބު ވިޔަފާރީގެ ވެރިފަރާތަށް ފެންނާނެ، މިސާލަކަށް "ފައިސާ ލިބިފައެއް ނުވޭ" ނުވަތަ "ސްލިޕް ކިޔައިގަނެވޭކަށް ނެތް". | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.reject_title` | Reject this payment | މި ފައިސާ ދެއްކުން ރުއްދުކުރޭ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.rejected_toast` | Payment rejected. The owner can upload a new slip. | ފައިސާ ދެއްކުން ރުއްދުކުރެވިއްޖެ. ވެރިފަރާތަށް އައު ސްލިޕެއް އަޕްލޯޑް ކުރެވޭނެ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.subtitle` | Transfer slips from businesses and payments taken by the team. | ވިޔަފާރިތަކުން ފޮނުވާ ޓްރާންސްފަރ ސްލިޕްތަކާއި ޓީމުން ނަގާ ފައިސާ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.title` | Payments | ފައިސާ ދެއްކުންތައް | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.until` | Until {{date}} | {{date}} އަށް | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.waiting` | Waiting for review | ޗެކްކުރަން ހުރި | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.payments.waiting_banner` | Payments waiting for approval: {{count}} | ބައްލަވަން ބާކީ ފައިސާ: {{count}} | needs_review | Super Admin phone app: payments to approve (new). |
| `superadmin.payments.waiting_open` | Open | ހުޅުވާ | needs_review | Super Admin phone app: payments to approve (new). |
| `superadmin.phone.active_accounts` | Active accounts | އެކްޓިވް އެކައުންޓުތައް | needs_review | OceanX Admin phone app (new). |
| `superadmin.phone.alerts_hint` | Get a notification on this phone when a payment is waiting, even when the app is closed. | ފައިސާއެއް ބައްލަވަން ބާކީ ވުމުން، އެޕް ހުޅުވާފައި ނުވިޔަސް މި ފޯނަށް ނޯޓިފިކޭޝަނެއް ލިބޭނެ. | needs_review | OceanX Admin phone app (new). |
| `superadmin.phone.alerts_on` | Notifications are on | ނޯޓިފިކޭޝަން ހުޅުވާފައި | needs_review | OceanX Admin phone app (new). |
| `superadmin.phone.alerts_title` | Notifications are off | ނޯޓިފިކޭޝަން ބަންދުކޮށްފައި | needs_review | OceanX Admin phone app (new). |
| `superadmin.phone.alerts_turn_off` | Turn off | ބަންދުކުރޭ | needs_review | OceanX Admin phone app (new). |
| `superadmin.phone.alerts_turn_on` | Turn on | ހުޅުވާ | needs_review | OceanX Admin phone app (new). |
| `superadmin.phone.all_done` | Nothing waiting. Every payment is checked. | ބައްލަވަން ބާކީ އެއްވެސް ފައިސާއެއް ނެތް. | needs_review | OceanX Admin phone app (new). |
| `superadmin.phone.full_admin_note` | Everything else in Super Admin: use a computer. | ސުޕަރ އެޑްމިންގެ އެހެން ހުރިހާ ކަމެއް: ކޮމްޕިއުޓަރުން. | needs_review | OceanX Admin phone app (new). |
| `superadmin.reviews.all_apps` | All apps | ހުރިހާ އެޕްތައް | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.all_ratings` | All ratings | ހުރިހާ ރޭޓިންގ | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.answered_one` | {{count}} answered | {{count}} ޖަވާބުދީފި | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.answered_other` | {{count}} answered | {{count}} ޖަވާބުދީފި | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.app` | App | އެޕް | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.ask_hint` | A review popup appears in the app for each account owner. They can send a review or choose Later (asked again after 3 days). Accounts that start after you send it are not asked. | ކޮންމެ އެކައުންޓެއްގެ ވެރިޔާއަށް އެޕްގައި ރިވިއު ޕޮޕްއަޕެއް ފެންނާނެ. ރިވިއު ފޮނުވުން ނުވަތަ "ފަހުން" ޚިޔާރުކުރެވޭނެ (3 ދުވަސް ފަހުން އަލުން ސުވާލުކުރާނެ). މިއީ ފޮނުވުމަށް ފަހު ފެށޭ އެކައުންޓުތަކަށް ނުފެންނާނެ. | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.ask_title` | Ask for a review | ރިވިއުއަށް އެދޭ | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.asking` | Asking now | މިހާރު އަހަމުން | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.average` | Average rating | އެވްރެޖް ރޭޓިންގ | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.count_one` | {{count}} review | {{count}} ރިވިއު | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.count_other` | {{count}} reviews | {{count}} ރިވިއު | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.from_request` | Answered your request | ރިކުއެސްޓަށް ޖަވާބުދީފި | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.later_one` | {{count}} said later | {{count}} ފަހުން ބުނެފި | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.later_other` | {{count}} said later | {{count}} ފަހުން ބުނެފި | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.message` | Message (optional) | މެސެޖް (ބޭނުންނަމަ) | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.message_hint` | Shown above the stars. | ތަރިތަކުގެ މަތީގައި ފެންނާނެ. | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.nav` | Reviews | ރިވިއުތައް | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.no_requests` | No requests sent yet. | އަދި ރިކުއެސްޓެއް ނުފޮނުވޭ. | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.none` | No reviews yet. | އަދި ރިވިއުއެއް ނެތް. | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.own` | Written on their own | އަމިއްލައަށް ލިޔެފައި | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.rating` | Rating | ރޭޓިންގ | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.requests` | Requests | ރިކުއެސްޓްތައް | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.send` | Send request | ރިކުއެސްޓް ފޮނުވާ | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.sent` | Review request sent | ރިވިއު ރިކުއެސްޓް ފޮނުވައިފި | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.stop` | Stop asking | އެހުން ހުއްޓާ | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.stop_confirm` | The review popup will no longer show. Reviews already sent stay. | ރިވިއު ޕޮޕްއަޕް އިތުރަށް ނުފެންނާނެ. ފޮނުވިފައިވާ ރިވިއުތައް ބާކީ ހުންނާނެ. | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.stopped` | Stopped | ހުއްޓާލެވިއްޖެ | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.subtitle` | Ask your users for a review and read what they say. | ބޭނުންކުރާ މީހުންގެ ކިބައިން ރިވިއު އެދި، އެމީހުން ބުނާ އެއްޗެއް ކިޔާ. | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.reviews.title` | Reviews | ރިވިއުތައް | needs_review | Reviews: popup asking for a review, and Super Admin reviews page (new). |
| `superadmin.security.two_factor` | Two-factor authentication | ދެ ފިޔަވަޅުގެ ވެރިފިކޭޝަން | needs_review | Literal; '2FA' loanword may be clearer to admins. |
| `superadmin.settings.bank_details` | Bank details for payments | ފައިސާ ދެއްކުމަށް ބޭންކް މަޢުލޫމާތު | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.settings.bank_details_hint` | Shown to businesses on the payment screen: bank, account name and account number(s). | ފައިސާ ދައްކާ ސްކްރީނުގައި ވިޔަފާރިތަކަށް ފެންނާނެ: ބޭންކް، އެކައުންޓުގެ ނަމާއި އެކައުންޓް ނަންބަރު(ތައް). | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.settings.billing_note` | Payment note | ފައިސާ ދެއްކުމާ ބެހޭ ނޯޓް | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.settings.billing_note_hint` | Optional, e.g. "Use your business name as the reference". | ބޭނުންނަމަ، މިސާލަކަށް "ރެފަރެންސްގައި ތިޔަ ވިޔަފާރީގެ ނަން ލިޔުއްވާ". | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.settings.billing_section` | Billing | ބިލިންގ | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.settings.reminder_days` | Remind before the end (days) | ނިމުމުގެ ކުރިން ހަނދާންކޮށްދޭނީ (ދުވަސް) | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.settings.reminder_days_hint` | Owners see a "Pay now" banner this many days before their trial or plan ends. | ޓްރަޔަލް ނުވަތަ ޕްލޭން ނިމުމުގެ މިހާ ދުވަސް ކުރިން ވެރިފަރާތްތަކަށް "މިހާރު ފައިސާ ދައްކަވާ" ބެނަރެއް ފެންނާނެ. | needs_review | New: subscription billing (bank transfer slip upload and review). |
| `superadmin.status.suspended` | Suspended | ހުއްޓާލާފައި | needs_review | Alternative: ސަސްޕެންޑްކޮށްފައި. |
| `tablet.pos_only_body` | Your account can’t use the POS. Sign in with a cashier or waiter account, or use a computer or phone for the rest of the system. | ތިޔަ އެކައުންޓުން ޕީއޯއެސް ބޭނުން ނުކުރެވޭނެ. ކޭޝިއަރ ނުވަތަ ވެއިޓަރ އެކައުންޓަކުން ވަދެވަޑައިގަންނަވާ، ނޫނީ ސިސްޓަމުގެ އެހެން ބައިތަކަށް ކޮމްޕިއުޓަރު ނުވަތަ ފޯނު ބޭނުން ކުރައްވާ. | needs_review | New: tablet app is POS only. |
| `tablet.pos_only_title` | This tablet is for the POS | މި ޓެބްލެޓަކީ ޕީއޯއެސް އަށް | needs_review | New: tablet app is POS only. |
| `tablet.sign_out_confirm` | Sign out of this tablet? Held orders stay in Open orders; an order that isn’t held is cleared. | މި ޓެބްލެޓުން ސައިން އައުޓް ވާންތޯ؟ ހޯލްޑް ކުރި އޯޑަރުތައް އޯޕަން އޯޑަރުގައި ހުންނާނެ؛ ހޯލްޑް ނުކުރާ އޯޑަރު ފޮހެވޭނެ. | needs_review | New: tablet app is POS only. |
| `time.minutes_ago` | {{count}} minutes ago | {{count}} މިނެޓު ކުރިން | needs_review | Relative time phrasing used in lists (e.g. last sign-in). Confirm natural word order. |
| `viber.on` | ON | ON | needs_review | Kept in Latin; alternative ހުޅުވާ is longer for a switch label. |
| `viber.status_off` | Viber notifications are disabled. Credit transactions will continue normally. | Viber ނޯޓިފިކޭޝަން ބަންދުކޮށްފައި. ދަރަނީގެ މުޢާމަލާތްތައް އާދައިގެ ގޮތުގައި ކުރިއަށް ދާނެ. | needs_review | ބަންދު matches common.disabled. Same notification-term question as status_on. |
| `viber.status_on` | Viber notifications will be sent for Credit (Pay Later) transactions when the customer has a registered Viber number. | ކަސްޓަމަރުގެ Viber ނަންބަރު ރަޖިސްޓަރީކޮށްފައިވާނަމަ، ދަރަންޏަށް (ފަހުން ދައްކާ) ކުރާ މުޢާމަލާތްތަކަށް Viber ނޯޓިފިކޭޝަން ފޮނުވޭނެ. | needs_review | Loanword ނޯޓިފިކޭޝަން used; alternative: އެންގުން / ހަބަރު. Confirm preferred term. |
| `account.reduce_animations` | Reduce animations | އެނިމޭޝަންތައް މަދުކުރޭ | confirmed | Translated by the business owner (native speaker). |
| `account.theme_dark` | Dark | އަނދިރި | confirmed | Translated by the business owner (native speaker). |
| `budget.accounts` | Budget accounts | ބަޖެޓް އެކައުންޓްތައް | confirmed | Translated by the business owner (native speaker). |
| `budget.accounts_subtitle` | People using Gravity Budget, their trial and plan. | Gravity Budget ބޭނުންކުރާ ފަރާތްތަކާއި، އެ ފަރާތްތަކުގެ ޓްރައިއަލް އަދި ޕްލޭން. | confirmed | Translated by the business owner (native speaker). |
| `budget.active_accounts` | Budget accounts | ބަޖެޓް އެކައުންޓްތައް | confirmed | Translated by the business owner (native speaker). |
| `budget.add` | Add | އިތުރުކުރޭ | confirmed | Translated by the business owner (native speaker). |
| `budget.add_income` | Income | އާމްދަނީ | confirmed | Translated by the business owner (native speaker). |
| `budget.add_spending` | Spending | ޚަރަދު | confirmed | Translated by the business owner (native speaker). |
| `budget.advice` | Advice | ލަފާ | confirmed | Translated by the business owner (native speaker). |
| `budget.after_bills` | Bills still to pay ({{amount}}) are already kept aside. | ދައްކަން ހުރި ބިލުތަކަށްވާ ފައިސާ ({{amount}}) މިހާރު ވަނީ ވަކިކޮށް ބަހައްޓާފައި. | confirmed | Translated by the business owner (native speaker). |
| `budget.all_categories` | All categories | ހުރިހާ ކެޓަގަރީތަކެއް | confirmed | Translated by the business owner (native speaker). |
| `budget.all_records` | All records | ހުރިހާ ރެކޯޑެއް | confirmed | Translated by the business owner (native speaker). |
| `budget.aside_1` | Write down spending in seconds, on your phone | ސިކުންތުކޮޅެއްގެ ތެރޭގައި ޚަރަދުތައް ނޯޓުކޮށްލެވޭނެ | confirmed | Translated by the business owner (native speaker). |
| `budget.aside_2` | A monthly limit for food, rent, bills and more | ކެއުމާއި ކުއްޔަށް މަހު ބަޖެޓެއް ކަނޑައެޅޭނެ | confirmed | Translated by the business owner (native speaker). |
| `budget.aside_3` | Save for a phone, Umrah, a wedding or a rainy day | ފޯނަކަށް، ޢުމްރާއަށް ނުވަތަ ބޭނުމަކަށް ފައިސާ ރައްކާކުރެވޭނެ | confirmed | Translated by the business owner (native speaker). |
| `budget.aside_4` | A monthly report you can download as PDF | ޕީޑީއެފް ގޮތުގައި ޑައުންލޯޑް ކުރެވޭނެ މަހު ރިޕޯޓެއް | confirmed | Translated by the business owner (native speaker). |
| `budget.aside_title` | Stop wondering where your salary went. | މުސާރައަށް ވީގޮތެއް ނޭނގި ހުންނަން ނުހައްދަވާ. | confirmed | Translated by the business owner (native speaker). |
| `budget.avg_spent` | On average you spend {{amount}} a month. | އާންމުކޮށް މަހަކު {{amount}} ޚަރަދުވޭ. | confirmed | Translated by the business owner (native speaker). |
| `budget.bill_amount` | Usual amount | އާންމުކޮށް އަރާ މިންވަރު | confirmed | Translated by the business owner (native speaker). |
| `budget.bill_amount_hint` | Change it if this month's bill is different. | މި މަހުގެ ބިލަށް ބަދަލެއް އައިސްފައިވާނަމަ ބަދަލުކުރައްވާ. | confirmed | Translated by the business owner (native speaker). |
| `budget.bill_name` | Bill | ބިލު | confirmed | Translated by the business owner (native speaker). |
| `budget.bill_name_hint` | e.g. Rent, Dhiraagu, STELCO, Car loan | މިސާލަކަށް: ކުލި، ދިރާގު، ސްޓެލްކޯ، ކާރު ލޯނު | confirmed | Translated by the business owner (native speaker). |
| `budget.bill_paid` | Bill paid and written down as spending. | ބިލު ދައްކައި، ޚަރަދުގެ ގޮތުގައި ލިޔެވިއްޖެ. | confirmed | Translated by the business owner (native speaker). |
| `budget.bills_hint` | Rent, phone, internet, electricity, loans: paid every month. | ކުލި، ފޯނު، އިންޓަނެޓް، ކަރަންޓު، ލޯނު: ކޮންމެ މަހަކު ދައްކަންޖެހޭ. | confirmed | Translated by the business owner (native speaker). |
| `budget.bills_this_month` | Bills this month | މި މަހުގެ ބިލުތައް | confirmed | Translated by the business owner (native speaker). |
| `budget.bills_to_pay` | Bills to pay | ދައްކަން ހުރި ބިލުތައް | confirmed | Translated by the business owner (native speaker). |
| `budget.business_name` | Your name | ތިޔަބޭފުޅާގެ ނަން | confirmed | Translated by the business owner (native speaker). |
| `budget.business_name_hint` | Shown on your monthly reports. | މަހު ރިޕޯޓުތަކުގައި ފެންނާނެ. | confirmed | Translated by the business owner (native speaker). |
| `budget.console` | Gravity Budget console | Gravity Budget ކޮންސޯލް | confirmed | Translated by the business owner (native speaker). |
| `budget.daily_spending` | Spending each day | ކޮންމެ ދުވަހެއްގެ ޚަރަދު | confirmed | Translated by the business owner (native speaker). |
| `budget.delete_bill` | Remove this bill? | މި ބިލު ފޮހެލަންވީތޯ؟ | confirmed | Translated by the business owner (native speaker). |
| `budget.delete_bill_body` | Bills already paid stay in your records. | ދައްކާފައިވާ ބިލުތައް ރެކޯޑުތަކުގައި ދެމިއޮންނާނެ. | confirmed | Translated by the business owner (native speaker). |
| `budget.delete_category` | Remove this category? | މި ކެޓަގަރީ އުނިކުރަންވީތަ؟ | confirmed | Translated by the business owner (native speaker). |
| `budget.delete_category_body` | Its records stay and count as Other. | މީގެ ރެކޯޑުތައް 'އެހެނިހެން' ގެ ގޮތުގައި ހިމެނިފައި ހުންނާނެ. | confirmed | Translated by the business owner (native speaker). |
| `budget.delete_goal` | Delete this goal? | މި ލަނޑުދަނޑި ފޮހެލަންވީތޯ؟ | confirmed | Translated by the business owner (native speaker). |
| `budget.delete_goal_body` | Its savings history is removed too. | މީގެ ސޭވިންގްސް ހިސްޓްރީވެސް ފޮހެވޭނެ. | confirmed | Translated by the business owner (native speaker). |
| `budget.download_month` | Download {{month}} as PDF | {{month}} ޕީޑީއެފް (PDF) ގޮތުގައި ޑައުންލޯޑްކުރޭ | confirmed | Translated by the business owner (native speaker). |
| `budget.due_day` | Due day | ދައްކަންޖެހޭ ދުވަސް | confirmed | Translated by the business owner (native speaker). |
| `budget.due_in_one` | Due tomorrow ({{date}}) | މާދަމާ ދައްކަންޖެހޭ ({{date}}) | confirmed | Translated by the business owner (native speaker). |
| `budget.due_in_other` | Due in {{count}} days ({{date}}) | {{count}} ދުވަސް ތެރޭ ދައްކަންޖެހޭ ({{date}}) | confirmed | Translated by the business owner (native speaker). |
| `budget.due_on` | Due {{date}} | ދައްކަންޖެހޭ ތާރީޚަކީ {{date}} | confirmed | Translated by the business owner (native speaker). |
| `budget.due_today` | Due today | މިއަދު ދައްކަންޖެހޭ | confirmed | Translated by the business owner (native speaker). |
| `budget.edit_bill` | Change bill | ބިލު ބަދަލުކުރައްވާ | confirmed | Translated by the business owner (native speaker). |
| `budget.edit_budget` | Edit | އުނިއިތުރު ގެނޭ | confirmed | Translated by the business owner (native speaker). |
| `budget.edit_category` | Change category | ކެޓަގަރީ ބަދަލުކުރޭ | confirmed | Translated by the business owner (native speaker). |
| `budget.edit_goal` | Change goal | ލަނޑުދަނޑި ބަދަލުކުރައްވާ | confirmed | Translated by the business owner (native speaker). |
| `budget.edit_record` | Change record | ރެކޯޑު ބަދަލުކުރޭ | confirmed | Translated by the business owner (native speaker). |
| `budget.every_month_on` | Every month on day {{day}} | ކޮންމެ މަހެއްގެވެސް {{day}} ވަނަ ދުވަހު | confirmed | Translated by the business owner (native speaker). |
| `budget.fewer_tips` | Show less | މަދުން ދައްކާ | confirmed | Translated by the business owner (native speaker). |
| `budget.goal_added` | {{amount}} saved. Well done! | {{amount}} ސޭވްކުރެވިއްޖެ. ވަރަށް މޮޅު! | confirmed | Translated by the business owner (native speaker). |
| `budget.goal_behind` | Put in {{amount}} more this month to stay on track | މިސްރާބުގައި ދެމިހުރުމަށް މި މަހު އިތުރަށް {{amount}} ލާ | confirmed | Translated by the business owner (native speaker). |
| `budget.goal_date` | Needed by | ބޭނުންވާ ތާރީޚު | confirmed | Translated by the business owner (native speaker). |
| `budget.goal_date_hint` | Optional. We will tell you how much to save each month. | އިޚްތިޔާރީ. ކޮންމެ މަހަކު ސޭވްކުރަންވީ އަދަދު އަޅުގަނޑުމެން ބުނެދޭނަން. | confirmed | Translated by the business owner (native speaker). |
| `budget.goal_done` | Goal reached! 🎉 | ލަނޑުދަނޑި ޙާޞިލުވެއްޖެ! 🎉 | confirmed | Translated by the business owner (native speaker). |
| `budget.goal_history` | History | ތާރީޚު / ކުރީގެ ރެކޯޑު | confirmed | Translated by the business owner (native speaker). |
| `budget.goal_late` | The date has passed. {{amount}} still needed. | ތާރީޚު ފާއިތުވެއްޖެ. އަދިވެސް {{amount}} ބޭނުންވޭ. | confirmed | Translated by the business owner (native speaker). |
| `budget.goal_name` | Goal | ލަނޑުދަނޑި | confirmed | Translated by the business owner (native speaker). |
| `budget.goal_name_hint` | e.g. New phone, Umrah, Emergency fund | މިސާލަކަށް: އައު ފޯނެއް، ޢުމްރާ، ކުއްލި ޙާލަތުގެ ފަންޑު | confirmed | Translated by the business owner (native speaker). |
| `budget.goal_on_track` | On track this month | މި މަހު ދަނީ ރަނގަޅު މިސްރާބަކަށް | confirmed | Translated by the business owner (native speaker). |
| `budget.goal_per_month` | Save {{amount}} a month to reach it by {{date}}. | {{date}} ގެ ކުރިން މި ލަނޑުދަނޑި ހާސިލުކުރުމަށް މަހަކު {{amount}} ރައްކާކުރޭ. | confirmed | Translated by the business owner (native speaker). |
| `budget.goal_remaining` | {{amount}} still needed. | އަދިވެސް {{amount}} ބޭނުންވޭ. | confirmed | Translated by the business owner (native speaker). |
| `budget.goal_saved_of` | {{saved}} saved of {{target}} | {{target}} ގެ ތެރެއިން {{saved}} ސޭވްކުރެވިއްޖެ | confirmed | Translated by the business owner (native speaker). |
| `budget.goal_target` | Amount needed | ބޭނުންވާ އަދަދު | confirmed | Translated by the business owner (native speaker). |
| `budget.goals_note` | Money you put into a goal is kept aside: it is not counted as money left to spend. | ލަނޑުދަނޑިއަކަށް ލާ ފައިސާ ބެހެއްޓޭނީ އެއްފަރާތްކޮށްފައެވެ: އެއީ ޚަރަދުކުރަން ބާކީ ހުރި ފައިސާގެ ގޮތުގައެއް ނުބެލެވޭނެއެވެ. | confirmed | Translated by the business owner (native speaker). |
| `budget.goals_total` | {{amount}} saved in all goals | ހުރިހާ ލަނޑުދަނޑިތަކަށް ޖުމްލަ {{amount}} ސޭވްކުރެވިއްޖެ | confirmed | Translated by the business owner (native speaker). |
| `budget.hello` | Hi {{name}} | ހައި {{name}} | confirmed | Translated by the business owner (native speaker). |
| `budget.icon` | Icon | އައިކަން | confirmed | Translated by the business owner (native speaker). |
| `budget.income` | Income | އާމްދަނީ | confirmed | Translated by the business owner (native speaker). |
| `budget.income_this_month` | Income this month | މި މަހުގެ އާމްދަނީ | confirmed | Translated by the business owner (native speaker). |
| `budget.income_types` | Income types | އާމްދަނީގެ ބާވަތްތައް | confirmed | Translated by the business owner (native speaker). |
| `budget.insight.bill_overdue` | {{name}} ({{amount}}) is past its due date and not paid. | {{name}} ({{amount}}) ގެ މުއްދަތު ހަމަވެއްޖެ، އަދި ފައިސާއެއް ނުދައްކާ. | confirmed | Translated by the business owner (native speaker). |
| `budget.insight.bills_soon_one` | 1 bill is due in the next 7 days: {{amount}}. | ކުރިއަށް އޮތް 7 ދުވަހުގެ ތެރޭގައި 1 ބިލު ދައްކަންޖެހޭ: {{amount}}. | confirmed | Translated by the business owner (native speaker). |
| `budget.insight.bills_soon_other` | {{count}} bills are due in the next 7 days: {{amount}}. | ކުރިއަށް އޮތް 7 ދުވަހުގެ ތެރޭގައި {{count}} ބިލު ދައްކަންޖެހޭ: {{amount}}. | confirmed | Translated by the business owner (native speaker). |
| `budget.insight.budget_over_income` | Your limits add up to {{amount}} more than your income. Lower some of them. | ކަނޑައެޅި ލިމިޓްތައް އާމްދަނީއަށްވުރެ {{amount}} އިތުރެވެ. ބައެއް ލިމިޓްތައް ދަށްކުރައްވާ. | confirmed | Translated by the business owner (native speaker). |
| `budget.insight.more_than_last` | You spent {{amount}} more on {{name}} than in all of last month. | ފާއިތުވި މުޅި މަހަށްވުރެ {{name}} އަށް {{amount}} އިތުރަށް މި މަހު ޚަރަދުކޮށްފީމުއެވެ. | confirmed | Translated by the business owner (native speaker). |
| `budget.insight.near_limit` | {{name}} is nearly at its limit: {{amount}} left. | {{name}} ގެ ލިމިޓް ގާތްގަނޑަކަށް ހަމަވަނީ: ބާކީ {{amount}}. | confirmed | Translated by the business owner (native speaker). |
| `budget.insight.no_income` | No income written down this month yet. Add your salary so we can tell what is left. | މި މަހު އަދި އެއްވެސް އާމްދަނީއެއް ލިޔެވިފައެއް ނެތް. ބާކީ ހުރި މިންވަރު ބެލުމަށް މުސާރަ އިތުރުކުރައްވާ. | confirmed | Translated by the business owner (native speaker). |
| `budget.insight.on_track` | You are on track this month. Keep going! | މި މަހު ހުރިހާ ކަމެއްވެސް ދަނީ ރަނގަޅަށް. ހިފަހައްޓާލައްވާ! | confirmed | Translated by the business owner (native speaker). |
| `budget.insight.over_income` | You have spent and saved {{amount}} more than came in this month. | މި މަހު ލިބުނު މިންވަރަށްވުރެ {{amount}} އިތުރަށް ޚަރަދުކޮށް، ސޭވްކޮށްފީމުއެވެ. | confirmed | Translated by the business owner (native speaker). |
| `budget.insight.over_limit` | {{name}} is {{amount}} over its limit. | {{name}} އުޅެނީ ލިމިޓަށްވުރެ {{amount}} މަތީގައެވެ. | confirmed | Translated by the business owner (native speaker). |
| `budget.insight.pace` | At this pace you will spend about {{amount}} this month, more than you earn. | މި ދާ ވަރަށް ބަލާއިރު، ލިބޭ މިންވަރަށްވުރެ އިތުރަށް މި މަހު ގާތްގަނޑަކަށް {{amount}} ޚަރަދުވާނެއެވެ. | confirmed | Translated by the business owner (native speaker). |
| `budget.insight.saved` | Well done: {{amount}} put into your goals this month. | ވަރަށް ރަނގަޅު: މި މަހު ލަނޑުދަނޑިތަކަށް {{amount}} ޖަމާކޮށްފީމުއެވެ. | confirmed | Translated by the business owner (native speaker). |
| `budget.insight.set_limits` | Give your main categories a monthly limit to know when to slow down. | ޚަރަދު ކުޑަކުރަންވީ ވަގުތު ދެނެގަތުމަށް، މައިގަނޑު ބައިތަކަށް މަހު ލިމިޓެއް ކަނޑައަޅުއްވާ. | confirmed | Translated by the business owner (native speaker). |
| `budget.insight.top` | Most of your money went on {{name}} ({{percent}}% of spending). | ފައިސާގެ ބޮޑުބައި ޚަރަދުވީ {{name}} އަށް (ޚަރަދުގެ {{percent}}%). | confirmed | Translated by the business owner (native speaker). |
| `budget.kind` | Type | ބާވަތް | confirmed | Translated by the business owner (native speaker). |
| `budget.last_month` | Last month | ފާއިތުވި މަސް | confirmed | Translated by the business owner (native speaker). |
| `budget.latest` | Latest | އެންމެ ފަހުގެ | confirmed | Translated by the business owner (native speaker). |
| `budget.left` | Left | ބާކީ | confirmed | Translated by the business owner (native speaker). |
| `budget.left_in` | {{amount}} left | ބާކީ {{amount}} | confirmed | Translated by the business owner (native speaker). |
| `budget.left_to_spend` | Left to spend this month | މި މަހު ޚަރަދުކުރަން ބާކީ ހުރި | confirmed | Translated by the business owner (native speaker). |
| `budget.limit_for` | Monthly limit for {{name}} | {{name}} އަށް މަހު ލިމިޓް | confirmed | Translated by the business owner (native speaker). |
| `budget.load_more` | Show more | އިތުރަށް ދައްކާ | confirmed | Translated by the business owner (native speaker). |
| `budget.mark_paid` | Mark as paid | ދައްކައިފި ކަމަށް ފާހަގަކުރައްވާ | confirmed | Translated by the business owner (native speaker). |
| `budget.money_in` | Money in | ވަން ފައިސާ | confirmed | Translated by the business owner (native speaker). |
| `budget.monthly_bills` | Monthly bills | މަހު ބިލުތައް | confirmed | Translated by the business owner (native speaker). |
| `budget.monthly_limit` | Monthly limit | މަހުގެ ލިމިޓް | confirmed | Translated by the business owner (native speaker). |
| `budget.monthly_limit_hint` | The most you want to spend on this in a month. Leave empty for no limit. | މަހެއްގެ ތެރޭގައި މިކަމަށް އެންމެ ގިނަވެގެން ޚަރަދުކުރަން ބޭނުންވާ މިންވަރު. ލިމިޓެއް ނެތް ނަމަ ހުސްކޮށް ބަހައްޓާ. | confirmed | Translated by the business owner (native speaker). |
| `budget.months_chart` | Money in and spent, month by month | ކޮންމެ މަހަކު ވަން އަދި ޚަރަދުވި ފައިސާ | confirmed | Translated by the business owner (native speaker). |
| `budget.more_details` | More details | އިތުރު ތަފުސީލު | confirmed | Translated by the business owner (native speaker). |
| `budget.more_tips_one` | 1 more tip | އިތުރު 1 އިރުޝާދު | confirmed | Translated by the business owner (native speaker). |
| `budget.more_tips_other` | {{count}} more tips | އިތުރު {{count}} އިރުޝާދު | confirmed | Translated by the business owner (native speaker). |
| `budget.my_budgets` | My budgets | މަގޭ ބަޖެޓްތައް | confirmed | Translated by the business owner (native speaker). |
| `budget.nav_home` | Home | ފުރަތަމަ ޞަފްޙާ | confirmed | Translated by the business owner (native speaker). |
| `budget.nav_months` | Months | މަސްތައް | confirmed | Translated by the business owner (native speaker). |
| `budget.nav_plan` | My budget | މަގޭ ބަޖެޓް | confirmed | Translated by the business owner (native speaker). |
| `budget.nav_spending` | Spending | ޚަރަދު | confirmed | Translated by the business owner (native speaker). |
| `budget.new_account` | New Budget account | އާ ބަޖެޓް އެކައުންޓެއް | confirmed | Translated by the business owner (native speaker). |
| `budget.new_bill` | New monthly bill | އައު މަހު ބިލެއް | confirmed | Translated by the business owner (native speaker). |
| `budget.new_category` | New spending category | ޚަރަދުގެ އާ ކެޓަގަރީއެއް | confirmed | Translated by the business owner (native speaker). |
| `budget.new_goal` | New goal | އައު ލަނޑުދަނޑިއެއް | confirmed | Translated by the business owner (native speaker). |
| `budget.new_income_category` | New income type | އާމްދަނީގެ އާ ބާވަތެއް | confirmed | Translated by the business owner (native speaker). |
| `budget.no_account` | New to Gravity Budget? | ގްރެވިޓީ ބަޖެޓަށް އަލެއްތޯ؟ | confirmed | Translated by the business owner (native speaker). |
| `budget.no_bills` | No bills yet. Add the ones you pay every month so they are never forgotten. | އަދި އެއްވެސް ބިލެއް ނެތް. ހަނދާން ނުނެތޭނޭހެން، ކޮންމެ މަހަކު ދައްކަންޖެހޭ ބިލުތައް އިތުރުކުރައްވާ. | confirmed | Translated by the business owner (native speaker). |
| `budget.no_goals` | No goals yet | އަދި އެއްވެސް ލަނޑުދަނޑިއެއް ނެތް | confirmed | Translated by the business owner (native speaker). |
| `budget.no_goals_hint` | Saving is easier with a goal. Add something you want, and how much it costs. | ލަނޑުދަނޑިއެއް އޮތުމުން ސޭވްކުރަން ފަސޭހަވާނެ. ބޭނުންވާ ކަމަކާއި، އެކަމަށްދާނެ ޚަރަދު އިތުރުކުރައްވާ. | confirmed | Translated by the business owner (native speaker). |
| `budget.no_limit` | No limit | ލިމިޓެއް ނެތް | confirmed | Translated by the business owner (native speaker). |
| `budget.no_limits_yet` | No monthly limits yet. | އަދި މަހުގެ ލިމިޓެއް ކަނޑައެއް ނާޅާ. | confirmed | Translated by the business owner (native speaker). |
| `budget.not_paid` | Not paid | ފައިސާ ނުދައްކާ | confirmed | Translated by the business owner (native speaker). |
| `budget.note_hint` | e.g. lunch, fuel | މިސާލަކަށް: މެންދުރުގެ ކެއުން، ތެޔޮ | confirmed | Translated by the business owner (native speaker). |
| `budget.nothing_safe` | Nothing is left to spend this month after your bills. Spend only on what you must. | ބިލްތަކަށް ފަހު މި މަހު ޚަރަދުކުރާކަށް އެއްވެސް އެއްޗެއް ބާކީއެއް ނެތް. ހަމައެކަނި ކޮންމެހެން ބޭނުންވާ ކަންކަމަށް ޚަރަދުކުރޭ. | confirmed | Translated by the business owner (native speaker). |
| `budget.nothing_spent` | Nothing spent yet this month. | މި މަހު އަދި އެއްވެސް ޚަރަދެއް ނުވޭ. | confirmed | Translated by the business owner (native speaker). |
| `budget.nothing_yet` | Nothing written down yet. | އަދި އެއްވެސް އެއްޗެއް ލިޔެވިފައެއް ނެތް. | confirmed | Translated by the business owner (native speaker). |
| `budget.nothing_yet_hint` | Tap Spending or Income to add your first record. | ފުރަތަމަ ރެކޯޑު އެޅުމަށް 'ޚަރަދު' ނުވަތަ 'އާމްދަނީ' އަށް ފިތާލާ. | confirmed | Translated by the business owner (native speaker). |
| `budget.optional` | Optional | އިޚްތިޔާރީ | confirmed | Translated by the business owner (native speaker). |
| `budget.other` | Other | އެހެނިހެން | confirmed | Translated by the business owner (native speaker). |
| `budget.over_by` | {{amount}} over the limit | ލިމިޓަށް ވުރެ {{amount}} އިތުރު | confirmed | Translated by the business owner (native speaker). |
| `budget.overdue_since` | Overdue since {{date}} | {{date}} އިން ފެށިގެން މުއްދަތު ހަމަވެފައި | confirmed | Translated by the business owner (native speaker). |
| `budget.overspent` | Spent more than came in | ލިބުނު ވަރަށް ވުރެ އިތުރަށް ޚަރަދުވެއްޖެ | confirmed | Translated by the business owner (native speaker). |
| `budget.paid_on` | Paid {{date}} | ދެއްކީ {{date}} | confirmed | Translated by the business owner (native speaker). |
| `budget.paid_with` | Paid with | ފައިސާ ދެއްކީ | confirmed | Translated by the business owner (native speaker). |
| `budget.paid.card` | Card | ކާޑު | confirmed | Translated by the business owner (native speaker). |
| `budget.paid.cash` | Cash | ނަގުދު ފައިސާ | confirmed | Translated by the business owner (native speaker). |
| `budget.paid.other` | Other | އެހެނިހެން | confirmed | Translated by the business owner (native speaker). |
| `budget.paid.transfer` | Transfer | ޓްރާންސްފަރ | confirmed | Translated by the business owner (native speaker). |
| `budget.pay` | Pay | ދައްކަވާ | confirmed | Translated by the business owner (native speaker). |
| `budget.pay_bill` | Pay {{name}} | {{name}} އަށް ފައިސާ ދައްކަވާ | confirmed | Translated by the business owner (native speaker). |
| `budget.payments` | Gravity Budget payments | Gravity Budget ގެ ފައިސާ ދެއްކުންތައް | confirmed | Translated by the business owner (native speaker). |
| `budget.plan_hint` | Your monthly limits, your bills and your income types. | މަހުގެ ލިމިޓްތަކާއި، ބިލްތަކާއި، އަދި އާމްދަނީގެ ބާވަތްތައް. | confirmed | Translated by the business owner (native speaker). |
| `budget.plan_over_income` | Your limits are {{amount}} more than your income ({{income}}). | ލިމިޓްތައް ހުރީ އާމްދަނީ ({{income}}) އަށް ވުރެ {{amount}} އިތުރަށް. | confirmed | Translated by the business owner (native speaker). |
| `budget.plan_title` | Gravity Budget plan | Gravity Budget ޕްލޭން | confirmed | Translated by the business owner (native speaker). |
| `budget.plan_under_income` | {{amount}} of your income ({{income}}) is not planned: a good amount to save. | އާމްދަނީ ({{income}}) ގެ ތެރެއިން {{amount}} އަކީ ރޭވިފައިނުވާ މިންވަރެއް: ރައްކާކުރުމަށް ރަނގަޅު އަދަދެއް. | confirmed | Translated by the business owner (native speaker). |
| `budget.planned_spending` | Planned spending a month | މަހަކު ޚަރަދުކުރުމަށް ރޭވިފައިވާ މިންވަރު | confirmed | Translated by the business owner (native speaker). |
| `budget.put_in` | Put money into {{name}} | {{name}} އަށް ފައިސާ ޖަމާކުރައްވާ | confirmed | Translated by the business owner (native speaker). |
| `budget.put_in_short` | Put in | ޖަމާކުރައްވާ | confirmed | Translated by the business owner (native speaker). |
| `budget.register_subtitle` | 24 hours free. Then MVR 50 a month. | 24 ގަޑިއިރު ހިލޭ. އޭގެ ފަހުން މަހަކު 50 ރުފިޔާ. | confirmed | Translated by the business owner (native speaker). |
| `budget.register_title` | Start your free trial | ހިލޭ ޓްރަޔަލް ފައްޓަވާ | confirmed | Translated by the business owner (native speaker). |
| `budget.report_footer` | Gravity Budget · budget.oceanx.app | Gravity Budget · budget.oceanx.app | confirmed | Translated by the business owner (native speaker). |
| `budget.report_made` | Made on {{date}} | ހެދީ {{date}} ގައި | confirmed | Translated by the business owner (native speaker). |
| `budget.report_title` | Monthly money report | މަހުގެ ފައިސާގެ ރިޕޯޓް | confirmed | Translated by the business owner (native speaker). |
| `budget.sa.create_account` | Create account | އެކައުންޓް ހަދާ | confirmed | Translated by the business owner (native speaker). |
| `budget.sa.create_hint` | For one person. They sign in with this email and the first password below. | އެއް މީހަކަށް. އެ ފަރާތުން ސައިން އިން ވާނީ މި އީމެއިލް އަދި ތިރީގައިވާ ފުރަތަމަ ޕާސްވޯޑުންނެވެ. | confirmed | Translated by the business owner (native speaker). |
| `budget.sa.details` | Details | ތަފުސީލު | confirmed | Translated by the business owner (native speaker). |
| `budget.sa.email_login` | Email (to sign in) | އީމެއިލް (ވަނުމަށްޓަކައި) | confirmed | Translated by the business owner (native speaker). |
| `budget.sa.full_name` | Full name | ފުރިހަމަ ނަން | confirmed | Translated by the business owner (native speaker). |
| `budget.sa.open_account` | Open account | އެކައުންޓް ހުޅުވާ | confirmed | Translated by the business owner (native speaker). |
| `budget.sa.person` | Person | މީހާ | confirmed | Translated by the business owner (native speaker). |
| `budget.safe_per_day_one` | You can spend {{amount}} today (last day of the month). | މިއަދު (މަހުގެ ފަހު ދުވަހު) {{amount}} ޚަރަދުކުރެވިދާނެ. | confirmed | Translated by the business owner (native speaker). |
| `budget.safe_per_day_other` | You can spend about {{amount}} a day for the next {{count}} days. | ކުރިއަށް އޮތް {{count}} ދުވަހު، ދުވާލަކު ގާތްގަނޑަކަށް {{amount}} ޚަރަދުކުރެވިދާނެ. | confirmed | Translated by the business owner (native speaker). |
| `budget.saved` | Saved | ރައްކާކުރެވުނު | confirmed | Translated by the business owner (native speaker). |
| `budget.set_limits` | Set limits | ލިމިޓް ކަނޑައަޅާ | confirmed | Translated by the business owner (native speaker). |
| `budget.setup_body` | Two minutes now, and every month you will know exactly where your money goes. | މިހާރު ހޭދަކޮށްލާ ދެ މިނެޓުން، ކޮންމެ މަހަކުވެސް ފައިސާ ޚަރަދުވިގޮތް ސީދާ އެނގޭނެ. | confirmed | Translated by the business owner (native speaker). |
| `budget.setup_done` | Your budget is ready. | ބަޖެޓް ތައްޔާރުވެއްޖެ. | confirmed | Translated by the business owner (native speaker). |
| `budget.setup_income` | Your income this month | މި މަހު ލިބުނު އާމްދަނީ | confirmed | Translated by the business owner (native speaker). |
| `budget.setup_income_hint` | Salary and any other money you received this month. You can add more later. | މުސާރަ އަދި މި މަހު ލިބުނު އެހެނިހެން ފައިސާ. ފަހުން އިތުރުކުރެވޭނެ. | confirmed | Translated by the business owner (native speaker). |
| `budget.setup_spending` | What do you spend on? | ޚަރަދުކުރަނީ ކޮން ކަންކަމަކަށްތޯ؟ | confirmed | Translated by the business owner (native speaker). |
| `budget.setup_spending_hint` | Untick what you don't need. Give a monthly limit to the ones you want to control (you can change it any time). | ބޭނުންނުވާ ބައިތަކުގެ ޓިކް ފިލުވާލައްވާ. ކޮންޓްރޯލް ކުރަން ބޭނުންވާ ބައިތަކަށް މަހު ލިމިޓެއް ކަނޑައަޅުއްވާ (ކޮންމެ ވަގުތަކުވެސް ބަދަލުކުރެވޭނެ). | confirmed | Translated by the business owner (native speaker). |
| `budget.setup_start` | Start my budget | މަގޭ ބަޖެޓް ފައްޓަވާ | confirmed | Translated by the business owner (native speaker). |
| `budget.setup_title` | Let's set up your budget | ހިނގާ ތިޔަބޭފުޅާގެ ބަޖެޓް އެކުލަވާލަމާ | confirmed | Translated by the business owner (native speaker). |
| `budget.spending` | Spending | ޚަރަދު | confirmed | Translated by the business owner (native speaker). |
| `budget.spending_limits` | Spending and limits | ޚަރަދާއި ލިމިޓްތައް | confirmed | Translated by the business owner (native speaker). |
| `budget.spent` | Spent | ޚަރަދުވި | confirmed | Translated by the business owner (native speaker). |
| `budget.spent_this_month` | {{amount}} spent this month | މި މަހު ޚަރަދުވި {{amount}} | confirmed | Translated by the business owner (native speaker). |
| `budget.start_trial` | Start my free trial | މަގޭ ހިލޭ ޓްރަޔަލް ފައްޓަވާ | confirmed | Translated by the business owner (native speaker). |
| `budget.starter.eating_out` | Eating out & coffee | ބޭރުން ކެއުމާއި ކޮފީ | confirmed | Translated by the business owner (native speaker). |
| `budget.starter.education` | Education | ތަޢުލީމު | confirmed | Translated by the business owner (native speaker). |
| `budget.starter.family` | Family support | ޢާއިލާއަށް ދޭ ޚަރަދު | confirmed | Translated by the business owner (native speaker). |
| `budget.starter.food` | Food & groceries | ކާބޯތަކެއްޗާއި ގޭތެރޭ ސާމާނު | confirmed | Translated by the business owner (native speaker). |
| `budget.starter.from_family` | From family | ޢާއިލާގެ ފަރާތުން | confirmed | Translated by the business owner (native speaker). |
| `budget.starter.fun` | Fun & outings | މަޖާކުރުމާއި ބޭރަށް ދިއުން | confirmed | Translated by the business owner (native speaker). |
| `budget.starter.health` | Health | ޞިއްޙަތު | confirmed | Translated by the business owner (native speaker). |
| `budget.starter.loans` | Loans & card payments | ލޯނާއި ކާޑު ޕޭމަންޓްތައް | confirmed | Translated by the business owner (native speaker). |
| `budget.starter.other` | Other | އެހެނިހެން | confirmed | Translated by the business owner (native speaker). |
| `budget.starter.phone` | Phone & internet | ފޯނާއި އިންޓަނެޓް | confirmed | Translated by the business owner (native speaker). |
| `budget.starter.rent` | Rent | ކުލި | confirmed | Translated by the business owner (native speaker). |
| `budget.starter.salary` | Salary | މުސާރަ | confirmed | Translated by the business owner (native speaker). |
| `budget.starter.shopping` | Shopping & clothes | ވިޔަފާރިކުރުމާއި އަންނައުނު | confirmed | Translated by the business owner (native speaker). |
| `budget.starter.side_income` | Side income | އިތުރު އާމްދަނީ | confirmed | Translated by the business owner (native speaker). |
| `budget.starter.transport` | Transport & fuel | ދަތުރުފަތުރާއި ތެޔޮ | confirmed | Translated by the business owner (native speaker). |
| `budget.starter.utilities` | Electricity & water | ކަރަންޓާއި ފެން | confirmed | Translated by the business owner (native speaker). |
| `budget.status` | Status | ހާލަތު | confirmed | Translated by the business owner (native speaker). |
| `budget.still_to_pay` | {{amount}} still to pay | އަދި ނުދައްކާ ހުރީ {{amount}} | confirmed | Translated by the business owner (native speaker). |
| `budget.tagline` | Know where your money goes | ތިބާގެ ފައިސާ ދާ ގޮތް ސާފުކޮށް އެނގޭނެ | confirmed | Translated by the business owner (native speaker). |
| `budget.take_out` | Take money out of {{name}} | {{name}} އިން ފައިސާ ނަންގަވާ | confirmed | Translated by the business owner (native speaker). |
| `budget.take_out_short` | Take out | ނަންގަވާ | confirmed | Translated by the business owner (native speaker). |
| `budget.this_month_title` | This month | މި މަސް | confirmed | Translated by the business owner (native speaker). |
| `budget.to_pay` | To pay | ދައްކަންޖެހޭ | confirmed | Translated by the business owner (native speaker). |
| `budget.total` | Total | ޖުމްލަ | confirmed | Translated by the business owner (native speaker). |
| `budget.vs_last_month_total` | vs last month | ފާއިތުވި މަހާ އަޅާބަލާއިރު | confirmed | Translated by the business owner (native speaker). |
| `budget.where_it_went` | Where your money went | ފައިސާ ޚަރަދުވި ގޮތް | confirmed | Translated by the business owner (native speaker). |
| `common.reset` | Reset | އަލުން ފަށާ | confirmed | Translated by the business owner (native speaker). |
| `common.showing_range` | Showing {{from}}–{{to}} of {{total}} | ދައްކަނީ: {{total}} ގެ ތެރެއިން {{from}} އިން {{to}} އަށް | confirmed | Translated by the business owner (native speaker). |
| `credit.all_time` | All time | ހުރިހާ ދުވަސްވަރެއް | confirmed | Translated by the business owner (native speaker). |
| `credit.as_of` | As of | މި ތާރީޚުގެ ނިޔަލަށް | confirmed | Translated by the business owner (native speaker). |
| `credit.available` | Available credit | ބާކީ ހުރި ކްރެޑިޓް | confirmed | Translated by the business owner (native speaker). |
| `credit.balance` | Balance | ބާކީ | confirmed | Translated by the business owner (native speaker). |
| `credit.balance_due` | Balance due | ދައްކަންޖެހޭ ބާކީ ފައިސާ | confirmed | Translated by the business owner (native speaker). |
| `credit.credit` | Credit | ކްރެޑިޓް | confirmed | Translated by the business owner (native speaker). |
| `credit.days` | Credit days | ކްރެޑިޓް މުއްދަތު (ދުވަސް) | confirmed | Translated by the business owner (native speaker). |
| `credit.days_overdue_other` | {{count}} days overdue | މުއްދަތު ހަމަވިތާ {{count}} ދުވަސް | confirmed | Translated by the business owner (native speaker). |
| `credit.debit` | Debit | ޑެބިޓް | confirmed | Translated by the business owner (native speaker). |
| `credit.dues_report` | Customer dues report | ކަސްޓަމަރުން ދައްކަންޖެހޭ ފައިސާގެ ރިޕޯޓް | confirmed | Translated by the business owner (native speaker). |
| `credit.entry` | Entry | އެންޓްރީ | confirmed | Translated by the business owner (native speaker). |
| `credit.fifo_hint` | The payment is applied to the oldest unpaid credit sales first. | ފައިސާ އެންމެ ފުރަތަމަ ކަނޑައެޅޭނީ ނުދައްކާ ހުރި އެންމެ ދުވަސްވީ ކްރެޑިޓް ވިއްކުންތަކަށެވެ. | confirmed | Translated by the business owner (native speaker). |
| `credit.grand_total` | Grand total | ޖުމްލަ އެކު | confirmed | Translated by the business owner (native speaker). |
| `credit.kinds.credit_sale` | Credit sale | ދަރަންޏަށް ވިއްކުން | confirmed | Translated by the business owner (native speaker). |
| `credit.limit` | Credit limit | ކްރެޑިޓް ލިމިޓް | confirmed | Translated by the business owner (native speaker). |
| `credit.outstanding` | Outstanding | ނުދައްކާ ހުރި ޖުމްލަ | confirmed | Translated by the business owner (native speaker). |
| `credit.page_title` | Credit & dues | ކްރެޑިޓް އަދި ދައްކަންޖެހޭ ފައިސާ | confirmed | Translated by the business owner (native speaker). |
| `credit.statement` | Statement | ސްޓޭޓްމަންޓް | confirmed | Translated by the business owner (native speaker). |
| `credit.total_due` | Total due | ޖުމްލަ ދައްކަންޖެހޭ | confirmed | Translated by the business owner (native speaker). |
| `customers.overview` | Overview | ޚުލާޞާ | confirmed | Translated by the business owner (native speaker). |
| `dashboard.good_afternoon` | Good afternoon | މެންދުރުފަހުގެ ސަލާމް | confirmed | Translated by the business owner (native speaker). |
| `dashboard.good_evening` | Good evening | ހަވީރުގެ ސަލާމް | confirmed | Translated by the business owner (native speaker). |
| `dashboard.good_morning` | Good morning | ބާއްޖަވެރި ހެނދުނެއް | confirmed | Translated by the business owner (native speaker). |
| `dashboard.w.kitchen_pending` | Kitchen tickets waiting | ކައްކަން ފޮނުވިފައިވާ ޓިކެޓްތައް | confirmed | Translated by the business owner (native speaker). |
| `documents.service_charge` | Service charge | ސާވިސް ޗާޖް | confirmed | Translated by the business owner (native speaker). |
| `documents.subtotal` | Subtotal | ސަބްޓޯޓަލް | confirmed | Translated by the business owner (native speaker). |
| `documents.tax` | Tax | ޓެކްސް | confirmed | Translated by the business owner (native speaker). |
| `documents.total` | Total | ޖުމްލަ | confirmed | Translated by the business owner (native speaker). |
| `documents.unit_price` | Unit price | ރޭޓް | confirmed | Translated by the business owner (native speaker). |
| `expenses.categories.electricity` | Electricity | ކަރަންޓް | confirmed | ކަރަންޓް — standard everyday term. |
| `expenses.categories.rent` | Rent | ކުލި | confirmed | ކުލި — standard. |
| `expenses.categories.salaries` | Salaries | މުސާރަ | confirmed | މުސާރަ — standard. |
| `flow.amount` | Amount | މިންވަރު | confirmed | Translated by the business owner (native speaker). |
| `flow.category` | Category | ކެޓަގަރީ | confirmed | Translated by the business owner (native speaker). |
| `flow.date` | Date | ތާރީޚު | confirmed | Translated by the business owner (native speaker). |
| `flow.delete_body` | It leaves every total and graph. | މިއީ ހުރިހާ ޖުމްލަ ތަކުންނާއި ޗާޓުތަކުން އުނިވާނެއެވެ. | confirmed | Translated by the business owner (native speaker). |
| `flow.delete_title` | Delete this record? | މި ރެކޯޑު ޑިލީޓްކުރަންވީތަ؟ | confirmed | Translated by the business owner (native speaker). |
| `flow.deleted` | Deleted | ޑިލީޓްކުރެވިއްޖެ | confirmed | Translated by the business owner (native speaker). |
| `flow.m1` | January | ޖެނުއަރީ | confirmed | Translated by the business owner (native speaker). |
| `flow.m10` | October | އޮކްޓޫބަރު | confirmed | Translated by the business owner (native speaker). |
| `flow.m11` | November | ނޮވެމްބަރު | confirmed | Translated by the business owner (native speaker). |
| `flow.m12` | December | ޑިސެމްބަރު | confirmed | Translated by the business owner (native speaker). |
| `flow.m2` | February | ފެބްރުއަރީ | confirmed | Translated by the business owner (native speaker). |
| `flow.m3` | March | މާރިޗު | confirmed | Translated by the business owner (native speaker). |
| `flow.m4` | April | އޭޕްރީލް | confirmed | Translated by the business owner (native speaker). |
| `flow.m5` | May | މޭ | confirmed | Translated by the business owner (native speaker). |
| `flow.m6` | June | ޖޫން | confirmed | Translated by the business owner (native speaker). |
| `flow.m7` | July | ޖުލައި | confirmed | Translated by the business owner (native speaker). |
| `flow.m8` | August | އޮގަސްޓު | confirmed | Translated by the business owner (native speaker). |
| `flow.m9` | September | ސެޕްޓެމްބަރު | confirmed | Translated by the business owner (native speaker). |
| `flow.mshort1` | Jan | ޖެނުއަރީ | confirmed | Translated by the business owner (native speaker). |
| `flow.mshort10` | Oct | އޮކްޓޫބަރު | confirmed | Translated by the business owner (native speaker). |
| `flow.mshort11` | Nov | ނޮވެމްބަރު | confirmed | Translated by the business owner (native speaker). |
| `flow.mshort12` | Dec | ޑިސެމްބަރު | confirmed | Translated by the business owner (native speaker). |
| `flow.mshort2` | Feb | ފެބްރުއަރީ | confirmed | Translated by the business owner (native speaker). |
| `flow.mshort3` | Mar | މާރިޗު | confirmed | Translated by the business owner (native speaker). |
| `flow.mshort4` | Apr | އޭޕްރީލް | confirmed | Translated by the business owner (native speaker). |
| `flow.mshort5` | May | މޭ | confirmed | Translated by the business owner (native speaker). |
| `flow.mshort6` | Jun | ޖޫން | confirmed | Translated by the business owner (native speaker). |
| `flow.mshort7` | Jul | ޖުލައި | confirmed | Translated by the business owner (native speaker). |
| `flow.mshort8` | Aug | އޮގަސްޓު | confirmed | Translated by the business owner (native speaker). |
| `flow.mshort9` | Sep | ސެޕްޓެމްބަރު | confirmed | Translated by the business owner (native speaker). |
| `flow.next_month` | Next month | ކުރިއަށް އޮތް މަސް | confirmed | Translated by the business owner (native speaker). |
| `flow.no_category` | No category | ކެޓަގަރީއެއް ނެތް | confirmed | Translated by the business owner (native speaker). |
| `flow.note` | Note (optional) | ނޯޓް (އިޚްތިޔާރީ) | confirmed | Translated by the business owner (native speaker). |
| `flow.prev_month` | Previous month | ފާއިތުވި މަސް | confirmed | Translated by the business owner (native speaker). |
| `flow.see_all` | See all | ހުރިހާ އެއްޗެއް ބަލާލަން | confirmed | Translated by the business owner (native speaker). |
| `hub.doc_statuses.paid` | Paid | ފައިސާ ދައްކާފައި | confirmed | Translated by the business owner (native speaker). |
| `karaoke.deposit` | Deposit (cash) | ޑިޕޮސިޓް (ނަގުދު ފައިސާ) | confirmed | Translated by the business owner (native speaker). |
| `karaoke.title` | Karaoke | ކަރައޯކޭ | confirmed | Translated by the business owner (native speaker). |
| `kitchen.actions.ready` | Served | ސާރވްކުރެވިއްޖެ | confirmed | Translated by the business owner (native speaker). |
| `kitchen.rush` | Mark as rush | އަވަސްކުރަން ފާހަގަކުރުން | confirmed | Translated by the business owner (native speaker). |
| `loyalty.points` | Points | ޕޮއިންޓްސް | confirmed | Translated by the business owner (native speaker). |
| `modules.inventory` | Inventory | އިންވެންޓްރީ | confirmed | Translated by the business owner (native speaker). |
| `modules.invoices` | Invoices | އިންވޮއިސްތައް | confirmed | Translated by the business owner (native speaker). |
| `modules.quotations` | Quotations | ކޯޓޭޝަންތައް | confirmed | Translated by the business owner (native speaker). |
| `modules.sales` | Sales | ވިއްކުންތައް | confirmed | Translated by the business owner (native speaker). |
| `nav.activity` | Activity log | ހަރަކާތްތަކުގެ ރެކޯޑް | confirmed | Translated by the business owner (native speaker). |
| `nav.open_pos` | Open POS | ޕީއޯއެސް ހުޅުވާ | confirmed | Translated by the business owner (native speaker). |
| `nav.outlets` | Outlets | އައުޓްލެޓްތައް | confirmed | Translated by the business owner (native speaker). |
| `nav.pos` | POS | ޕީއޯއެސް | confirmed | Translated by the business owner (native speaker). |
| `nav.qr_menu` | QR Menu | ކިއުއާރް މެނޫ | confirmed | Translated by the business owner (native speaker). |
| `notifications.empty` | You're all caught up. | ހުރިހާ މަޢުލޫމާތެއް ވަނީ އަދާހަމަކުރެވިފައި. | confirmed | Translated by the business owner (native speaker). |
| `notify.credit_payment` | {{customer}} paid {{amount}} towards credit | {{customer}} ވަނީ ދަރަންޏަށް {{amount}} ދައްކާފައި | confirmed | Translated by the business owner (native speaker). |
| `palette.actions` | Quick actions | އަވަސް ފިޔަވަޅުތައް | confirmed | Translated by the business owner (native speaker). |
| `palette.placeholder` | Search or jump to… | ހޯއްދަވާ ނުވަތަ ދާންވީ ތަން ޚިޔާރުކުރައްވާ… | confirmed | Translated by the business owner (native speaker). |
| `payment_methods.card` | Card | ކާޑު | confirmed | Translated by the business owner (native speaker). |
| `payment_methods.cash` | Cash | ނަގުދު ފައިސާ | confirmed | Translated by the business owner (native speaker). |
| `payment_methods.credit` | Credit (pay later) | ކްރެޑިޓް (ފަހުން ފައިސާ ދައްކާގޮތަށް) | confirmed | Translated by the business owner (native speaker). |
| `payments.kinds.credit_payment` | Credit payment | ކްރެޑިޓް ފައިސާ ދެއްކުން | confirmed | Translated by the business owner (native speaker). |
| `perm.qr_menu_manage` | Manage QR menu | QR މެނޫ މެނޭޖްކުރޭ | confirmed | Business decision: acronyms (POS, QR, SKU, CSV) stay in Latin letters inside Dhivehi text, matching hardware labels and receipts. |
| `pos.change_due` | Change | އަނބުރާ ދޭންޖެހޭ ފައިސާ | confirmed | Translated by the business owner (native speaker). |
| `pos.credit_to` | {{amount}} on credit to {{name}} | {{amount}} ދަރަންޏަށް {{name}} އަށް | confirmed | Translated by the business owner (native speaker). |
| `pos.discount_short` | Disc. | ޑިސްކައުންޓް | confirmed | Translated by the business owner (native speaker). |
| `pos.hold` | Hold | މަޑުޖައްސާލުން | confirmed | Translated by the business owner (native speaker). |
| `pos.order_types.dine_in` | Dine-in | ތަނުގައި ކެއުން (ޑައިން-އިން) | confirmed | Translated by the business owner (native speaker). |
| `pos.order_types.takeaway` | Takeaway | ޓޭކްއަވޭ | confirmed | Translated by the business owner (native speaker). |
| `pos.redeem_points` | Redeem points (available: {{points}}) | ޕޮއިންޓް ބޭނުންކުރުން (ލިބެންހުރީ: {{points}}) | confirmed | Translated by the business owner (native speaker). |
| `print.bill_to` | Bill to | ބިލް ރައްދުވާ ފަރާތް | confirmed | Translated by the business owner (native speaker). |
| `print.cashier` | Cashier | ކޭޝިއަރު | confirmed | Translated by the business owner (native speaker). |
| `print.change` | Change | އަނބުރާ ދޭންޖެހޭ ފައިސާ | confirmed | Translated by the business owner (native speaker). |
| `print.charges` | Charges | ޗާޖުތައް | confirmed | Translated by the business owner (native speaker). |
| `print.closing_balance` | Closing balance | ނިމުނުއިރު ހުރި ބާކީ ފައިސާ | confirmed | Translated by the business owner (native speaker). |
| `print.days_overdue` | Days overdue | މުއްދަތު ހަމަވި ފަހުން ވީ ދުވަސް | confirmed | Translated by the business owner (native speaker). |
| `print.invoice` | Invoice | އިންވޮއިސް | confirmed | Translated by the business owner (native speaker). |
| `print.open_items` | Unpaid items | ފައިސާ ނުދައްކާ ހުރި އައިޓަމްތައް | confirmed | Translated by the business owner (native speaker). |
| `print.opening_balance` | Opening balance | ފެށުނުއިރު ހުރި ބާކީ ފައިސާ | confirmed | Translated by the business owner (native speaker). |
| `print.overdue_amount` | Overdue | މުއްދަތު ހަމަވެފައި | confirmed | Translated by the business owner (native speaker). |
| `print.payments` | Payments | ދެއްކި ފައިސާ | confirmed | Translated by the business owner (native speaker). |
| `print.pdf_failed` | Could not create the PDF. Try Print → Save as PDF instead. | ޕީޑީއެފް ހެދޭގޮތެއް ނުވި. ޕްރިންޓް → "ސޭވް އޭޒް ޕީޑީއެފް" އަށް ފިއްތަވާލައްވާ. | confirmed | Translated by the business owner (native speaker). |
| `print.prepared_for` | Prepared for | ލިބެންވީ | confirmed | Translated by the business owner (native speaker). |
| `print.quotation` | Quotation | ކޯޓޭޝަން | confirmed | Translated by the business owner (native speaker). |
| `print.receipt` | Receipt | ރަސީދު | confirmed | Translated by the business owner (native speaker). |
| `print.statement` | Statement of account | އެކައުންޓް ސްޓޭޓްމަންޓް | confirmed | Translated by the business owner (native speaker). |
| `print.thank_you` | Thank you! | ޝުކުރިއްޔާ! | confirmed | Translated by the business owner (native speaker). |
| `print.total_outstanding` | Total outstanding | ދައްކަންޖެހޭ ޖުމްލަ ފައިސާ | confirmed | Translated by the business owner (native speaker). |
| `print.unit_price` | Unit price | ރޭޓް | confirmed | Translated by the business owner (native speaker). |
| `products.cost_price` | Cost price | ގަތް އަގު | confirmed | Translated by the business owner (native speaker). |
| `products.item` | Item | އައިޓަމް | confirmed | Translated by the business owner (native speaker). |
| `products.min_stock` | Low-stock alert at | ސްޓޮކް މަދުވާކަމުގެ އިންޒާރު މި އަދަދަށް ދިޔުމުން: | confirmed | Translated by the business owner (native speaker). |
| `products.photo_hint` | Shown on the POS and the QR menu. Any phone or camera photo works; it is resized automatically. | ޕީއޯއެސް (POS) އަދި ކިއުއާރް މެނޫއިން ފެންނާނެއެވެ. ކޮންމެ ފޯނަކުން ނުވަތަ ކެމެރާއަކުން ނަގާފައިވާ ފޮޓޯއެއްވެސް ބޭނުންކުރެވޭނެއެވެ؛ އޭގެ ސައިޒު އޮޓޮމެޓިކުން ހަމަޖެހޭނެއެވެ. | confirmed | Translated by the business owner (native speaker). |
| `products.recipe_cost` | Cost per portion | ޕޯޝަނަކަށް ޖެހޭ ޚަރަދު | confirmed | Translated by the business owner (native speaker). |
| `products.sku` | SKU | އެސްކޭޔޫ (SKU) | confirmed | Translated by the business owner (native speaker). |
| `products.types.ingredient` | Ingredient | ބޭނުންކުރާ ސާމާނު / ތަކެތި | confirmed | Translated by the business owner (native speaker). |
| `products.types.service` | Service | ޚިދުމަތް | confirmed | Translated by the business owner (native speaker). |
| `products.unit` | Unit | ޔުނިޓް | confirmed | Translated by the business owner (native speaker). |
| `public_menu.not_found_body` | This menu does not exist or is not published. | މި މެނޫއެއް ނެތް ނުވަތަ އަދި ޝާއިއުކޮށްފައެއް ނުވޭ. | confirmed | Translated by the business owner (native speaker). |
| `public_menu.staff_will_take` | Our staff will take your order | އަޅުގަނޑުމެންގެ ސްޓާފަކު ތިޔަބޭފުޅާގެ އޯޑަރު ނަގާނެ | confirmed | Translated by the business owner (native speaker). |
| `public_menu.your_table` | Table {{table}} | މޭޒު {{table}} | confirmed | Translated by the business owner (native speaker). |
| `qr.auto_update` | This QR code never changes. When you edit items, prices or photos, the menu updates automatically. | މި ކިއުއާރް ކޯޑު ދުވަހަކުވެސް ބަދަލެއް ނުވާނެ. އައިޓަމް، އަގު ނުވަތަ ފޮޓޯ ބަދަލުކުރުމުން، މެނޫ އަމިއްލައަށް އަޕްޑޭޓް ވާނެ. | confirmed | Translated by the business owner (native speaker). |
| `qr.card_generic` | Our staff will be with you shortly | އަޅުގަނޑުމެންގެ ސްޓާފަކު އިރުކޮޅަކުން ޚިދުމަތް ދޭނެ | confirmed | Translated by the business owner (native speaker). |
| `qr.card_subtitle` | Point your phone camera at the code | ފޯނުގެ ކެމެރާ ކޯޑާ ދިމާލަށް އަޅުވާލައްވާ | confirmed | Translated by the business owner (native speaker). |
| `qr.card_table` | Table {{table}} | މޭޒު {{table}} | confirmed | Translated by the business owner (native speaker). |
| `qr.card_title` | Scan for menu | މެނޫ ބެއްލެވުމަށް ސްކޭން ކުރައްވާ | confirmed | Translated by the business owner (native speaker). |
| `qr.copied` | Link copied | ލިންކު ކޮޕީކުރެވިއްޖެ | confirmed | Translated by the business owner (native speaker). |
| `qr.copy_link` | Copy link | ލިންކު ކޮޕީކުރޭ | confirmed | Translated by the business owner (native speaker). |
| `qr.customers_can_order` | Customers can order from the menu | ކަސްޓަމަރުންނަށް މެނޫއިން އޯޑަރު ކުރެވޭނެ | confirmed | Translated by the business owner (native speaker). |
| `qr.download_cards` | Download {{count}} cards (PDF) | {{count}} ކާޑު ޑައުންލޯޑް ކުރައްވާ (ޕީޑީއެފް) | confirmed | Translated by the business owner (native speaker). |
| `qr.example_link` | Example link | މިސާލު ލިންކު | confirmed | Translated by the business owner (native speaker). |
| `qr.generic_card` | General card (no table) | އާންމު ކާޑު (މޭޒު ކަނޑަނާޅާ) | confirmed | Translated by the business owner (native speaker). |
| `qr.menu_off` | The menu is switched off. Customers who scan will see that it is unavailable. | މެނޫ ވަނީ ނިއްވާލެވިފައި. ސްކޭންކުރާ ކަސްޓަމަރުންނަށް ފެންނާނީ މެނޫ މިވަގުތު ލިބެން ނެތް ކަމަށެވެ. | confirmed | Translated by the business owner (native speaker). |
| `qr.message_placeholder` | e.g. Welcome! Call a waiter when you are ready to order. | މިސާލަކަށް: މަރުޙަބާ! އޯޑަރު ދެއްވަން ތައްޔާރުވުމުން ވެއިޓަރަކަށް ގޮވާލައްވާ. | confirmed | Translated by the business owner (native speaker). |
| `qr.mode_order` | Customers can place orders themselves from their phone. | ކަސްޓަމަރުންނަށް އެބޭފުޅުންގެ ފޯނުން އަމިއްލައަށް އޯޑަރު ކުރެވޭނެ. | confirmed | Translated by the business owner (native speaker). |
| `qr.mode_view_only` | Menu only. Customers browse the menu and your staff take the order. | ހަމައެކަނި މެނޫ ބެލުމަށް. ކަސްޓަމަރުން މެނޫ ބަލާނީ، އަދި އޯޑަރު ނަގާނީ ސްޓާފުން. | confirmed | Translated by the business owner (native speaker). |
| `qr.no_tables` | No tables yet. Add tables to print a card for each one, or print a general card. | އަދި އެއްވެސް މޭޒެއް ނެތް. ކޮންމެ މޭޒަކަށް ވަކިން ކާޑު ޕްރިންޓް ކުރުމަށްޓަކައި މޭޒު އިތުރުކުރައްވާ، ނުވަތަ އާންމު ކާޑެއް ޕްރިންޓް ކުރައްވާ. | confirmed | Translated by the business owner (native speaker). |
| `qr.open_menu` | Open menu | މެނޫ ހުޅުވާ | confirmed | Translated by the business owner (native speaker). |
| `qr.settings` | Menu settings | މެނޫ ސެޓިންގްސް | confirmed | Translated by the business owner (native speaker). |
| `qr.subtitle` | Customers scan the code at their table to see your menu. No printed menu books needed. | މެނޫ ބެލުމަށްޓަކައި ކަސްޓަމަރުން މޭޒުމަތީގައިވާ ކޯޑު ސްކޭން ކުރާނެ. ޕްރިންޓްކޮށްފައިވާ މެނޫ ފޮތްތަކެއް ބޭނުމެއް ނުވާނެ. | confirmed | Translated by the business owner (native speaker). |
| `qr.table_cards` | Table QR cards | މޭޒުގެ ކިއުއާރް ކާޑުތައް | confirmed | Translated by the business owner (native speaker). |
| `qr.table_cards_hint` | Print one card for each table. The card shows the table name, so staff know where the customer is sitting. | ކޮންމެ މޭޒަކަށް ކާޑެއް ޕްރިންޓް ކުރައްވާ. ކާޑުގައި މޭޒުގެ ނަން އިންނާނެތީ، ކަސްޓަމަރު އިން ތަން ސްޓާފުންނަށް އެނގޭނެ. | confirmed | Translated by the business owner (native speaker). |
| `qr.title` | QR Menu | ކިއުއާރް މެނޫ | confirmed | Translated by the business owner (native speaker). |
| `quotations.valid_until` | Valid until | މުއްދަތު ހަމަވާ ތާރީޚް | confirmed | Translated by the business owner (native speaker). |
| `reports.types.credit` | Credit & dues | ކްރެޑިޓް އަދި ދައްކަންޖެހޭ ފައިސާ | confirmed | Translated by the business owner (native speaker). |
| `reservations.party_other` | {{count}} guests | {{count}} މެހެމާނުން | confirmed | Translated by the business owner (native speaker). |
| `reservations.title` | Reservations | ރިޒަވޭޝަންތައް | confirmed | Translated by the business owner (native speaker). |
| `roles.system.business_admin` | Business Admin | ބިޒްނަސް އެޑްމިން | confirmed | Translated by the business owner (native speaker). |
| `roles.system.cashier` | Cashier | ކޭޝިއަރު | confirmed | Translated by the business owner (native speaker). |
| `roles.system.kitchen_staff` | Kitchen Staff | ބަދިގޭގެ ސްޓާފުން | confirmed | Translated by the business owner (native speaker). |
| `roles.system.salesperson` | Salesperson | ސޭލްސްޕާސަން | confirmed | Translated by the business owner (native speaker). |
| `roles.system.waiter` | Waiter | ވެއިޓަރު | confirmed | Translated by the business owner (native speaker). |
| `roles.title` | Roles & permissions | ރޯލްތަކާއި ހުއްދަތައް | confirmed | Translated by the business owner (native speaker). |
| `sales.void` | Void | ބާތިލު | confirmed | Translated by the business owner (native speaker). |
| `sales.void_hint` | Stock is returned and payments are reversed. This cannot be undone. | ސްޓޮކް އަނބުރާ ޖަމާވާނެ އަދި ފައިސާ އަނބުރާ ރައްދުވާނެއެވެ. މިކަން އަނބުރާއެއް ނުގެނެވޭނެއެވެ. | confirmed | Translated by the business owner (native speaker). |
| `settings.service_charge_enabled` | Apply service charge | ސަރވިސް ޗާޖު ނަގާ | confirmed | ސަރވިސް ޗާޖު is the common term on Maldivian bills. |
| `settings.tabs.receipt` | Receipts | ރަސީދު | confirmed | Standard term. |
| `status_labels.available` | Available | ލިބެންހުރި | confirmed | Translated by the business owner (native speaker). |
| `status_labels.issued` | Issued | ދޫކުރެވިފައި | confirmed | Translated by the business owner (native speaker). |
| `status_labels.no_show` | No-show | ހާޒިރެއްނުވޭ | confirmed | Translated by the business owner (native speaker). |
| `status_labels.occupied` | Occupied | ބޭނުންކުރެވެނީ | confirmed | Translated by the business owner (native speaker). |
| `status_labels.overdue` | Overdue | މުއްދަތު ހަމަވެފައި | confirmed | Translated by the business owner (native speaker). |
| `status_labels.paid` | Paid | ފައިސާ ދައްކާފައި | confirmed | Translated by the business owner (native speaker). |
| `status_labels.rejected` | Rejected | ރިޖެކްޓްކުރެވިފައި | confirmed | Translated by the business owner (native speaker). |
| `status_labels.seated` | Seated | އިށީނދެފައި | confirmed | Translated by the business owner (native speaker). |
| `status_labels.void` | Void | ބާތިލު | confirmed | Translated by the business owner (native speaker). |
| `status.pending_title` | Awaiting approval | އެޕްރޫވަލްގެ އިންތިޒާރުގައި | confirmed | Translated by the business owner (native speaker). |
| `system.faruma_missing` | The Faruma font is not installed, so Dhivehi text may not display correctly. | ފަރުމާ ފޮންޓް އިންސްޓޯލް ކުރެވިފައި ނެތުމުން، ދިވެހި ލިޔުންތައް ރަނގަޅަށް ނުފެނިދާނެއެވެ. | confirmed | Translated by the business owner (native speaker). |
| `tables.seats_other` | {{count}} seats | {{count}} ގޮނޑި | confirmed | Translated by the business owner (native speaker). |
| `users.owner` | Owner | ވެރިޔާ | confirmed | Translated by the business owner (native speaker). |
| `validation.too_many` | Select at most {{max}}. | ގިނަވެގެން {{max}} ޚިޔާރުކުރައްވާ. | confirmed | Translated by the business owner (native speaker). |
