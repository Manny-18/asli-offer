/**
 * Team Akerlof · AsliOffer user test
 * Creates the whole Google Form plus a linked response Sheet in your Drive.
 *
 * How to use (2 minutes):
 *  1. Go to https://script.google.com  ->  New project
 *  2. Delete what is there, paste this whole file, click Save
 *  3. Click Run (function: createAsliOfferForm). Allow the permissions it asks for.
 *  4. Open View -> Logs (or Execution log). Copy the "SEND TO TESTERS" link.
 *
 * If you host the MVP somewhere else (for example Netlify), change MVP_URL first.
 */

const MVP_URL = 'https://claude.ai/artifact/7dQidBfwMwMyXRzdpDGJcz';

const MESSAGES = [
  'Hello, ShopKart partner hiring for part time online job. Give 5-star ratings to products and get Rs 150 per task. Daily earning Rs 2500+. WhatsApp me to start: wa.me/919800000000',
  "Hi Rahul, I'm Neha from Talent Acquisition at Finlytics. We saw your profile for the Business Analyst Intern role. If interested, please apply on our careers page (finlytics.com/careers). The process has an online assessment and two interview rounds. No fee is charged at any stage.",
  'Congratulations! Your profile is shortlisted for Customer Support Executive at a reputed MNC in Bangalore. Salary 32,000 per month. Direct joining, no interview. Pay Rs 2,500 registration fee to confirm your joining letter and send the payment screenshot on WhatsApp.',
  'Dear candidate, thank you for attending the pre-placement talk on campus. Shortlisted students will receive the aptitude test link from careers@brightpath.in by Friday. Please bring your college ID and two copies of your resume to the interview.'
];

function createAsliOfferForm() {
  const form = FormApp.create('AsliOffer user test · Team Akerlof');
  form.setDescription(
    'A 5-minute test for our Product Management course project at FORE School of Management.\n' +
    'You will judge four short job messages on your own, then check them with our prototype, AsliOffer.\n' +
    'No names or emails are collected. The four messages were written by our team for this test.');
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setProgressBar(true);
  form.setConfirmationMessage('Thank you! Your answers help Team Akerlof make AsliOffer better.');

  const req = (item) => item.setRequired(true);

  // ---------- Section 1: about you ----------
  req(form.addMultipleChoiceItem().setTitle('Which best describes you?')
    .setChoiceValues(['Final-year student', 'MBA / postgraduate student', 'Fresher (0–2 years of work)',
                      'Working professional (2+ years)', 'Other']));
  req(form.addMultipleChoiceItem().setTitle('Your age')
    .setChoiceValues(['Under 20', '20–22', '23–25', '26–30', 'Over 30']));
  req(form.addMultipleChoiceItem().setTitle('In the last 12 months, did you get a job offer or recruiter message you suspected was a scam?')
    .setChoiceValues(['Yes, more than once', 'Yes, once', 'No', 'Not sure']));
  form.addCheckboxItem().setTitle('Where did suspicious job messages reach you? (tick all that apply)')
    .setHelpText('Skip if none.')
    .setChoiceValues(['WhatsApp', 'Telegram', 'Email', 'SMS', 'Phone call', 'LinkedIn',
                      'A job portal (Naukri, Indeed, apna, Internshala…)', 'Instagram or other social media']);
  form.addCheckboxItem().setTitle('What did the suspicious message ask you to do? (tick all that apply)')
    .setHelpText('Skip if none.')
    .setChoiceValues(['Pay a fee or deposit', 'Share Aadhaar, PAN, bank details or an OTP',
                      'Do paid tasks (likes, ratings, reviews)', 'Move the chat to WhatsApp or Telegram',
                      'Join without an interview', 'Click a link or install an app']);
  form.addCheckboxItem().setTitle('Did you lose anything because of it? (tick all that apply)')
    .setHelpText('Skip if none.')
    .setChoiceValues(['Money', 'Documents or personal data', 'Time', 'A genuine opportunity', 'Nothing']);
  form.addCheckboxItem().setTitle('How did you check whether it was real? (tick all that apply)')
    .setHelpText('Skip if none.')
    .setChoiceValues(['Searched online', 'Asked friends or family', 'Checked the company website or LinkedIn',
                      'Asked the placement cell', 'Ignored it', 'Did not check']);

  // ---------- Section 2: on your own ----------
  form.addPageBreakItem().setTitle('Part A · Judge on your own')
    .setHelpText('Read each message and decide if it is a genuine job message or a scam. Do NOT use AsliOffer yet.');
  MESSAGES.forEach((m, i) => {
    req(form.addMultipleChoiceItem().setTitle('A' + (i + 1) + '. Message ' + (i + 1) + ': real or scam?')
      .setHelpText(m).setChoiceValues(['Real', 'Scam', 'Not sure']));
  });
  req(form.addScaleItem().setTitle('A5. How confident are you in your four answers above?')
    .setBounds(1, 5).setLabels('Not confident', 'Very confident'));

  // ---------- Section 3: with AsliOffer ----------
  form.addPageBreakItem().setTitle('Part B · Now check with AsliOffer')
    .setHelpText('Open AsliOffer in a new tab: ' + MVP_URL +
                 '\nCopy each message below, paste it into AsliOffer, click Check, and answer again.');
  MESSAGES.forEach((m, i) => {
    req(form.addMultipleChoiceItem().setTitle('B' + (i + 1) + '. Message ' + (i + 1) + ' after AsliOffer: real or scam?')
      .setHelpText(m).setChoiceValues(['Real', 'Scam', 'Not sure']));
  });
  req(form.addScaleItem().setTitle('B5. How confident are you in your answers now?')
    .setBounds(1, 5).setLabels('Not confident', 'Very confident'));
  req(form.addScaleItem().setTitle('B6. How easy was AsliOffer to use?')
    .setBounds(1, 5).setLabels('Very hard', 'Very easy'));
  req(form.addMultipleChoiceItem().setTitle('B7. Did the red flags it showed make sense to you?')
    .setChoiceValues(['Yes, all of them', 'Mostly', 'Not really']));

  // ---------- Section 4: fit and price ----------
  form.addPageBreakItem().setTitle('Part C · Would you use it?');
  req(form.addMultipleChoiceItem().setTitle('C1. How would you feel if you could no longer use AsliOffer?')
    .setChoiceValues(['Very disappointed', 'Somewhat disappointed', 'Not disappointed']));
  req(form.addScaleItem().setTitle('C2. How likely are you to recommend AsliOffer to a friend who is job hunting?')
    .setBounds(0, 10).setLabels('Not at all likely', 'Extremely likely'));
  req(form.addMultipleChoiceItem().setTitle('C3. Would you use it the next time a job message comes from someone you don’t know?')
    .setChoiceValues(['Definitely', 'Probably', 'Probably not', 'No']));
  req(form.addMultipleChoiceItem().setTitle('C4. What is the most you would pay per year for unlimited checks plus a WhatsApp checker?')
    .setChoiceValues(['Only if free', '₹49', '₹99', '₹199', 'More than ₹199']));
  form.addParagraphTextItem().setTitle('C5. One thing we should improve or add');

  // ---------- Linked response Sheet ----------
  const ss = SpreadsheetApp.create('AsliOffer user test (Responses) · Team Akerlof');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  const live = form.getPublishedUrl();
  let shortUrl = live;
  try { shortUrl = form.shortenFormUrl(live); } catch (e) {}
  Logger.log('SEND TO TESTERS: ' + shortUrl);
  Logger.log('Edit the form:   ' + form.getEditUrl());
  Logger.log('Response Sheet:  ' + ss.getUrl());
}
