LM ACCOUNTS WEBSITE - LATEST COMPLETE PREVIEW PACKAGE

This ZIP contains the complete development website, not a patch.

Included: English and Arabic language toggle, responsive navigation, services and pricing, live UK tax deadline dashboard, Google reviews, tax estimator, referral section, driver-led About section, searchable FAQ with 15 questions and answers, client forms, contact links and all image assets.

PUBLISH TO THE PREVIEW REPOSITORY ONLY
1. Extract this ZIP.
2. Upload the contents of the lm-accounts-website folder into the root of the lm-accounts-preview GitHub repository.
3. Replace existing files and the assets folder when prompted.
4. Commit directly to main.
5. Refresh the preview with Ctrl+F5.

Do not upload this package to the official lm-accounts.github.io repository until the preview has been approved.

Tax FAQ answers provide general information only. Check current HMRC guidance for individual circumstances.


CLIENT PORTAL PREVIEW
- Open client-portal.html to view the non-production portal prototype.
- Client and admin views use fictional sample data only.
- Authentication, database, document upload/storage and OneDrive integration are not implemented.
- Do not enter or upload real client or financial information.
- Keep this prototype in the preview repository only until secure backend design and testing are complete.

CLIENT PORTAL PROTOTYPE V2
- Added a client-side demo form to add income and expense transactions and update sample totals in the current page session.
- Added local file selection UI for document uploads; files are not transmitted or stored.
- No real authentication, database, secure upload, or OneDrive integration is included.
- Do not use real client information or documents in this preview.

CLIENT PORTAL PROTOTYPE V3
- Fixed the document picker presentation so the browser's default file input is hidden and only the styled upload control is visible.
- Improved selected-file feedback in the preview. Files remain local and are not uploaded or stored.

CLIENT PORTAL PROTOTYPE V4 - ACCESS LEVELS
- Added a client access-level switch for Self Assessment-only (basic) and MTD / Full access.
- Basic access shows annual Self Assessment document collection and preparation progress, but hides transaction-level bookkeeping and full financial summaries.
- Full access exposes shared income and expense entry and financial summaries. MTD submission is not connected or active.
- Admin sample table now displays each sample client's portal access level.
- This is still a front-end demonstration. It has no real authentication, role enforcement, database, secure uploads, or live client records.

CLIENT PORTAL PROTOTYPE V5 - ACCESS SWITCH LOAD FIX
- Cache-busted client-portal.css and client-portal.js references with v=5.
- Client portal script now initializes after DOMContentLoaded and access buttons expose aria-pressed state.
- Upload the complete package contents to the preview repository, replacing existing files, then hard-refresh the portal (Ctrl+F5).

CLIENT PORTAL PROTOTYPE V6 - ADMIN CLIENT MANAGEMENT
- Added a Manage Clients area to the admin preview.
- Admin can add fictional demo clients with name, email, phone, service package, payment status and account status.
- Existing sample clients have editable package, payment and account-status dropdowns.
- All changes are temporary in the browser page only. No database, login, secure access control, payment processing or document storage is connected.

CLIENT PORTAL PROTOTYPE V7 - INDIVIDUAL CLIENT FILE
- Added a View file action for each client in the Manage Clients table.
- The client file preview shows contact details, current package, payment status, account status, sample document checklist, illustrative income/expense summary, payment history and follow-up notes.
- New clients added in the demo also receive a View file action.
- All information is fictional and temporary; no secure database, storage, authentication or real document handling is connected.

CLIENT PORTAL PROTOTYPE V8 - INTERACTIVE CLIENT FILES
- Client file contact details can be edited and are reflected in the admin client list.
- Document checklist statuses can be changed; additional document requests can be added.
- Income and expense transactions can be added per selected demo client, with live totals and estimated profit.
- Payments can be recorded with amount, date and reference; payment history and recorded total update.
- Internal notes can be added with a date and displayed in the selected client file.
- These records are held only in page memory and reset when the page is refreshed. No secure database, authentication, storage, file upload backend or live client access is connected. Use fictional data only.
\nCLIENT PORTAL PROTOTYPE V9 - CLIENT FILE OPENING FIX\n- Fixed the missing payment-history summary element that caused the client file JavaScript to stop.\n- Added a defensive check for that element and refreshed portal asset cache versions.\n- Retains the full Version 8 portal and all existing features.\n
CLIENT PORTAL PROTOTYPE V10 - DOCUMENT REGISTER
- Added per-client document categories: income, expenses, bank statements, mileage, tax documents and other.
- Added local file selection for PDF, image, Word, Excel and CSV demo files (maximum 10 MB each).
- Added per-document statuses: Requested, Received, Reviewed, Needs clarification and Not required.
- Added View file links for locally selected files while the page remains open.
- IMPORTANT: file selections use temporary browser object URLs and are not uploaded to a server, saved persistently or secured. Use fictional test documents only.

CLIENT PORTAL PROTOTYPE V11 - UPLOAD BUTTON RELIABILITY FIX
- Changed document-add interaction to delegated click handling, with explicit validation and visible success/error feedback.
- This remains a browser-only demo. Files are not uploaded to a secure server or persistently stored.
