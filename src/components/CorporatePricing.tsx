import Image from 'next/image'
import Photo from './Photo'
import styles from './CorporatePricing.module.css'

export default function CorporatePricing() {
  return (
    <main className={styles.page}>

      {/* Hero */}
      <section className={styles.altHeroSection}>
        <div className={styles.altHeroLeft}>
          <p className={styles.altLabel}>In Office Company Headshot Photography</p>
          <h1 className={styles.altHeroHeading}>
            CORPORATE &amp; TEAM HEADSHOTS<span className={styles.dot}>.</span>
          </h1>
        </div>
        <div className={styles.altHeroGallery}>
          {[
            { src: '/corp-gallery/corporate-headshot-man-tie-formal-dark-backdrop.jpg', alt: 'Headshot of a bearded man in a navy suit and black tie, with a composed expression against a dark grey background' },
            { src: '/corp-gallery/toronto-executive-headshot-woman-editorial-warm.jpg', alt: 'Headshot of a woman with long curly grey hair and blue glasses in a navy cardigan, smiling against a pale blue background' },
            { src: '/corp-gallery/corporate-headshot-man-open-collar-modern.jpg', alt: 'Headshot of a woman with long grey hair in a dark green jacket, smiling against a pale blue-grey background' },
            { src: '/corp-gallery/headshot-portrait-neutral-background.jpg', alt: 'Headshot of a woman with long brown hair in a taupe blazer and white top, smiling against a beige background' },
            { src: '/corp-gallery/executive-portrait-man-charcoal-blazer-studio.jpg', alt: 'Headshot of a man with dark hair and glasses in a navy suit and teal tie, smiling against a dark grey background' },
            { src: '/corp-gallery/headshot-woman-confident-expression.jpg', alt: 'Headshot of a woman with long red hair in a green satin blouse, smiling against a beige background' },
            { src: '/corp-gallery/legal-team-professional-headshots-polished.jpg', alt: 'Headshot of a woman with shoulder-length dark hair in a dark green sweater and gold pendant, smiling' },
            { src: '/corp-gallery/executive-headshot-man-navy-suit-clean-backdrop.jpg', alt: 'Headshot of a man in a navy suit, light blue shirt and striped tie, smiling against a pale blue-grey background' },
            { src: '/corp-gallery/headshot-white-background-studio-toronto.jpg', alt: 'Toronto headshot of a man with glasses in a blue suit and plaid tie, smiling softly against a light grey background' },
          ].map((img, i) => (
            <div key={i} className={styles.altGalleryItem}>
              <Photo src={img.src} alt={img.alt} fill sizes="(max-width: 900px) 33vw, 17vw" className={styles.image} />
            </div>
          ))}
        </div>
      </section>

      {/* Our studio in your office */}
      <section className={styles.altSection}>
        <h2 className={styles.altHeading}>
          OUR STUDIO IN YOUR OFFICE<span className={styles.dot}>.</span>
        </h2>
        <div className={styles.altBody}>
          <p className={styles.altBodyLabel}>About us</p>
          <div className={styles.altBodyText}>
            <p>We work with companies throughout Toronto and the GTA, photographing up to 40 people in a session. We bring a travelling studio to your offices and make photo day easy and fun.</p>
            <p>Whether it&apos;s a single executive portrait or headshots for an entire team, every person gets the same level of care. We&apos;ll work with you ahead of time to understand your brand and visual style, and plan the entire flow so your team&apos;s schedule stays on track. We provide sign-up templates, tips, and best practices so everyone arrives prepared and ready to make the most of their time in front of the camera. The goal is consistent, polished headshots across your whole team that people actually want on their LinkedIn and company bio.</p>
            <p>And we&apos;re here for the long haul. When new hires join, we can photograph them at our studio or make a follow-up visit to your office so every team member matches. Some of our clients have been working with us for over a decade.</p>
          </div>
        </div>
      </section>

      {/* Team gallery */}
      <section className={styles.teamGallery}>
        {[
          { src: '/corp-gallery/toronto-corporate-team-headshots-modern-office.jpg', alt: 'Headshot of a woman with long dark hair in a black top and beaded necklace, smiling against a pale blue-grey background' },
          { src: '/corp-gallery/law-firm-team-headshots-professional-studio.jpg',    alt: 'Headshot of a woman with long straight dark hair in a black top and cardigan, smiling broadly' },
          { src: '/corp-gallery/startup-team-headshots-toronto-casual-approachable.jpg', alt: 'Headshot of a man with dark wavy hair and a moustache in a navy quarter-zip sweater, smiling broadly' },
          { src: '/corp-gallery/corporate-executive-group-portrait-toronto.jpg',     alt: 'Headshot of a woman with long dark hair in a pale grey cardigan and white top, smiling' },
          { src: '/corp-gallery/legal-team-professional-headshots-polished.jpg',     alt: 'Headshot of a woman with shoulder-length dark hair in a dark green sweater and gold pendant, smiling' },
          { src: '/corp-gallery/toronto-startup-founders-headshot-editorial.jpg',    alt: 'Headshot of a woman with her hair pulled back in a white blouse, smiling against a pale blue-grey background' },
        ].map((img, i) => (
          <div key={i} className={styles.teamGalleryItem}>
            <Photo src={img.src} alt={img.alt} fill sizes="(max-width: 768px) 50vw, 17vw" className={styles.teamGalleryImage} />
          </div>
        ))}
      </section>

      {/* Our Style */}
      <section className={styles.altSection}>
        <h2 className={styles.altHeading}>
          OUR STYLE<span className={styles.dot}>.</span>
        </h2>
        <div className={styles.altBody}>
          <p className={styles.altBodyLabel}>Aesthetic</p>
          <div className={styles.altBodyText}>
            <p>A lot of business photography still looks like it was taken in 2005. Harsh lighting, forced smiles, and dated looking backdrops. We take a different approach. Our portraits are modern, bright, and approachable. Beyond the technical, we take the time to connect with every person in front of the camera, making them laugh, keeping things loose, and capturing the kind of genuine expressions that makes people feel like themselves.</p>
            <ol className={styles.numberedList}>
              <li className={styles.numberedItem}>
                <span className={styles.numberedIndex}>[01]</span>
                <div className={styles.numberedContent}>
                  <strong className={styles.numberedTitle}>Tailored to your brand.</strong>
                  <span className={styles.numberedDesc}>We tailor the style of portraiture to your brand, whether that&apos;s formal, casual, or creative.</span>
                </div>
              </li>
              <li className={styles.numberedItem}>
                <span className={styles.numberedIndex}>[02]</span>
                <div className={styles.numberedContent}>
                  <strong className={styles.numberedTitle}>Exceptional lighting.</strong>
                  <span className={styles.numberedDesc}>Soft studio lighting that mimics natural light, so everyone looks relaxed and naturally themselves.</span>
                </div>
              </li>
              <li className={styles.numberedItem}>
                <span className={styles.numberedIndex}>[03]</span>
                <div className={styles.numberedContent}>
                  <strong className={styles.numberedTitle}>Style guide matching.</strong>
                  <span className={styles.numberedDesc}>If you have an existing photography style, we can match it, keeping everything consistent across your team.</span>
                </div>
              </li>
              <li className={styles.numberedItem}>
                <span className={styles.numberedIndex}>[04]</span>
                <div className={styles.numberedContent}>
                  <strong className={styles.numberedTitle}>Natural retouching.</strong>
                  <span className={styles.numberedDesc}>High-end editing with a light touch. No one will look overly Photoshopped.</span>
                </div>
              </li>
              <li className={styles.numberedItem}>
                <span className={styles.numberedIndex}>[05]</span>
                <div className={styles.numberedContent}>
                  <strong className={styles.numberedTitle}>Cohesive team look.</strong>
                  <span className={styles.numberedDesc}>Consistent look and feel across every portrait, so your team page looks like it belongs together.</span>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Pull quote */}
      <blockquote className={styles.pullQuote}>
        <p className={styles.pullQuoteText}>&ldquo;Working with Calvin and his incredible team over the past four years has been nothing short of outstanding. As a marketing team within a full‑service business law firm, we rely heavily on partners who understand professionalism, consistency, and the importance of making our people feel at ease. Calvin delivers all of that and more.</p>
        <p className={styles.pullQuoteText}>The quality of the work speaks for itself, but what truly sets Calvin apart is his reliability. Turnaround times are always quick, communication is seamless, and the experience is smooth from start to finish. He has become an invaluable asset to our marketing efforts, and we can&apos;t imagine working without him.&rdquo;</p>
        <footer className={styles.pullQuoteAttrib}>— Lindsay Everitt, Chief Marketing Officer, Goodmans LLP</footer>
      </blockquote>

      {/* Team gallery 2 — 12 images */}
      <section className={styles.teamGallery}>
        {[
          { src: '/corp-gallery/toronto-corporate-headshot-woman-pearl-earrings-polished.jpg', alt: 'Headshot of a woman with long dark wavy hair in a camel blazer and dark top, smiling softly against a dark background' },
          { src: '/corp-gallery/executive-portrait-man-charcoal-blazer-studio.jpg', alt: 'Headshot of a man with dark hair and glasses in a navy suit and teal tie, smiling against a dark grey background' },
          { src: '/corp-gallery/professional-headshot-woman-glasses-approachable-toronto.jpg', alt: 'Headshot of a woman with long brown hair and round glasses in a burgundy blazer, smiling against a dark grey background' },
          { src: '/corp-gallery/corporate-headshot-man-white-shirt-minimal-backdrop.jpg', alt: 'Headshot of a man in a grey checked blazer, white shirt and burgundy dotted tie, smiling against a grey background' },
          { src: '/corp-gallery/toronto-business-headshot-woman-side-profile-elegant.jpg', alt: 'Toronto headshot of a woman with long dark wavy hair in a grey blazer and white top, smiling at the camera' },
          { src: '/corp-gallery/executive-headshot-man-confident-smile-warm-light.jpg', alt: 'Headshot of a woman with long strawberry-blonde hair in a lilac blazer, smiling against a dark grey background' },
          { src: '/corp-gallery/professional-portrait-woman-black-blazer-toronto-studio.jpg', alt: 'Headshot of a woman with long brown hair in a black blazer and pale top, smiling against a dark grey background' },
          { src: '/corp-gallery/corporate-headshot-man-beard-modern-professional.jpg', alt: 'Headshot of a woman with straight dark hair in a light grey blazer, smiling with her arms crossed' },
          { src: '/corp-gallery/toronto-executive-headshot-woman-cream-blouse-natural.jpg', alt: 'Headshot of a man with short brown hair in a navy suit and patterned tie, smiling softly against a dark grey background' },
          { src: '/corp-gallery/business-portrait-man-three-quarter-studio-light.jpg', alt: 'Headshot of a man with short curly hair and a goatee in a grey suit and dark tie, smiling broadly' },
          { src: '/corp-gallery/professional-headshot-woman-relaxed-expression-toronto.jpg', alt: 'Headshot of a woman with long dark hair in a black blazer and bold blue-grey necklace, smiling' },
          { src: '/corp-gallery/corporate-headshot-man-tie-formal-dark-backdrop.jpg', alt: 'Headshot of a bearded man in a navy suit and black tie, with a composed expression against a dark grey background' },
        ].map((img, i) => (
          <div key={i} className={styles.teamGalleryItem}>
            <Photo src={img.src} alt={img.alt} fill sizes="(max-width: 768px) 50vw, 17vw" className={styles.teamGalleryImage} />
          </div>
        ))}
      </section>

      {/* How it works */}
      <section className={styles.altSection}>
        <h2 className={styles.altHeading}>
          HOW WE WORK<span className={styles.dot}>.</span>
        </h2>
        <div className={styles.altBody}>
          <p className={styles.altBodyLabel}>Process</p>
          <div className={styles.altBodyText}>
            <p>We keep the process efficient and seamless, with minimal disruption to your team&apos;s schedule. Each person gets a short, focused session, and we shoot tethered to a computer so everyone can see the results in real time.</p>
            <ol className={styles.numberedList}>
              <li className={styles.numberedItem}>
                <span className={styles.numberedIndex}>[01]</span>
                <div className={styles.numberedContent}>
                  <strong className={styles.numberedTitle}>10 to 15 minutes per person.</strong>
                  <span className={styles.numberedDesc}>That&apos;s all it takes. Each session is designed to give people enough time to relax, warm up, and forget they&apos;re being photographed. We typically capture 25 to 50 images per person, giving you plenty to choose from.</span>
                </div>
              </li>
              <li className={styles.numberedItem}>
                <span className={styles.numberedIndex}>[02]</span>
                <div className={styles.numberedContent}>
                  <strong className={styles.numberedTitle}>Multiple looks captured.</strong>
                  <span className={styles.numberedDesc}>We shoot a variety of expressions and angles so everyone walks away knowing we captured their best side.</span>
                </div>
              </li>
              <li className={styles.numberedItem}>
                <span className={styles.numberedIndex}>[03]</span>
                <div className={styles.numberedContent}>
                  <strong className={styles.numberedTitle}>Real-time review.</strong>
                  <span className={styles.numberedDesc}>Images are displayed on screen as we shoot. Adjustments happen in the moment, and no one leaves wondering if we got the shot.</span>
                </div>
              </li>
              <li className={styles.numberedItem}>
                <span className={styles.numberedIndex}>[04]</span>
                <div className={styles.numberedContent}>
                  <strong className={styles.numberedTitle}>On time, every time.</strong>
                  <span className={styles.numberedDesc}>We help with scheduling and sign-up sheets in advance so no one&apos;s waiting around. Your team shows up at their slot, shoots, and gets right back to their day.</span>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Team gallery 3 — 6 images */}
      <section className={styles.teamGallery}>
        {[
          { src: '/corp-gallery/toronto-corporate-headshot-woman-confident-studio.jpg', alt: 'Headshot of a man with short dark hair and stubble in a navy suit and patterned blue tie, smiling' },
          { src: '/corp-gallery/executive-headshot-man-navy-suit-clean-backdrop.jpg', alt: 'Headshot of a man in a navy suit, light blue shirt and striped tie, smiling against a pale blue-grey background' },
          { src: '/corp-gallery/professional-portrait-woman-natural-light-toronto.jpg', alt: 'Headshot of a man with round blue glasses in a dark suit and striped blue tie, smiling against a pale background' },
          { src: '/corp-gallery/corporate-headshot-man-open-collar-modern.jpg', alt: 'Headshot of a woman with long grey hair in a dark green jacket, smiling against a pale blue-grey background' },
          { src: '/corp-gallery/toronto-executive-headshot-woman-editorial-warm.jpg', alt: 'Headshot of a woman with long curly grey hair and blue glasses in a navy cardigan, smiling against a pale blue background' },
          { src: '/corp-gallery/business-professional-headshot-man-grey-background.jpg', alt: 'Headshot of a woman with long black hair and large round earrings in a pale turtleneck and black vest, smiling' },
        ].map((img, i) => (
          <div key={i} className={styles.teamGalleryItem}>
            <Photo src={img.src} alt={img.alt} fill sizes="(max-width: 768px) 50vw, 17vw" className={styles.teamGalleryImage} />
          </div>
        ))}
      </section>

      {/* Pull quote — Karen Oliveira */}
      <blockquote className={styles.pullQuote}>
        <p className={styles.pullQuoteText}>&ldquo;Aird &amp; Berlis has had the pleasure of working with Calvin, and now Gabi, for the past 10 years. Throughout that time, they have become invaluable partners in helping us capture the people that represent our organization. They consistently take the time to understand our vision and bring it to life through high-quality images. Their ability to make people feel comfortable in front of the camera, while capturing authentic and polished photographs, is a true testament to their talent and expertise.</p>
        <p className={styles.pullQuoteText}>We greatly value the relationship we have built over the years and appreciate the dedication and creativity they bring to every project. We look forward to continuing our partnership with them for many years to come.&rdquo;</p>
        <footer className={styles.pullQuoteAttrib}>— Karen Oliveira, Manager, Communications, Aird &amp; Berlis LLP</footer>
      </blockquote>

      {/* After the Shoot */}
      <section className={styles.altSection}>
        <h2 className={styles.altHeading}>
          AFTER THE SHOOT<span className={styles.dot}>.</span>
        </h2>
        <div className={styles.altBody}>
          <p className={styles.altBodyLabel}>Deliverables</p>
          <div className={styles.altBodyText}>
            <p>After the session, each team member gets a private gallery link with 25 to 50 proof images to browse and choose from. Our quoted rate always includes at least one fully retouched, high-resolution image per person, covering things like wispy hairs, blemishes, and minor clothing adjustments.</p>
            <ol className={styles.numberedList}>
              <li className={styles.numberedItem}>
                <span className={styles.numberedIndex}>[01]</span>
                <div className={styles.numberedContent}>
                  <strong className={styles.numberedTitle}>Private gallery.</strong>
                  <span className={styles.numberedDesc}>Each person receives 25&ndash;50 proof images to keep and choose from.</span>
                </div>
              </li>
              <li className={styles.numberedItem}>
                <span className={styles.numberedIndex}>[02]</span>
                <div className={styles.numberedContent}>
                  <strong className={styles.numberedTitle}>Included retouching.</strong>
                  <span className={styles.numberedDesc}>One fully retouched, high-resolution image per person.</span>
                </div>
              </li>
              <li className={styles.numberedItem}>
                <span className={styles.numberedIndex}>[03]</span>
                <div className={styles.numberedContent}>
                  <strong className={styles.numberedTitle}>Optional extras.</strong>
                  <span className={styles.numberedDesc}>Additional retouches can be added to any package. Many teams go with two per person, giving everyone a pair to choose from: a big smile and something more subtle, or a tie and no-tie option.</span>
                </div>
              </li>
              <li className={styles.numberedItem}>
                <span className={styles.numberedIndex}>[04]</span>
                <div className={styles.numberedContent}>
                  <strong className={styles.numberedTitle}>Timeline.</strong>
                  <span className={styles.numberedDesc}>Proof galleries delivered within a week of the shoot. Final edits within 2 weeks of selection. If you&apos;re on a tight deadline, rush turnaround is available for an additional fee.</span>
                </div>
              </li>
              <li className={styles.numberedItem}>
                <span className={styles.numberedIndex}>[05]</span>
                <div className={styles.numberedContent}>
                  <strong className={styles.numberedTitle}>Formats.</strong>
                  <span className={styles.numberedDesc}>Images provided in multi-crop, web-ready versions to suit LinkedIn, websites, and internal use.</span>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Pull quote — Lisa Piersanti */}
      <blockquote className={styles.pullQuote}>
        <p className={styles.pullQuoteText}>&ldquo;I can&apos;t recommend Gabi enough. I&apos;ve worked with her for personal headshots and corporate events, and people always notice the care and energy she brings behind the camera. She has a way of making you feel completely at ease, and somehow captures the little in-between moments that bring the photos to life.&rdquo;</p>
        <footer className={styles.pullQuoteAttrib}>— Lisa Piersanti, Head of Marketing, Junction</footer>
      </blockquote>

      {/* Resources */}
      <section className={styles.altSection}>
        <h2 className={styles.altHeading}>
          WE&apos;VE GOT YOU COVERED<span className={styles.dot}>.</span>
        </h2>
        <div className={styles.altBody}>
          <p className={styles.altBodyLabel}>Resources</p>
          <div className={styles.altBodyText}>
            <p>We handle the logistics so you don&apos;t have to.</p>
            <ol className={styles.numberedList}>
              <li className={styles.numberedItem}>
                <span className={styles.numberedIndex}>[01]</span>
                <div className={styles.numberedContent}>
                  <strong className={styles.numberedTitle}>Team prep guides.</strong>
                  <span className={styles.numberedDesc}>Wardrobe tips, what to expect, and day-of details sent to your team ahead of time. Everyone shows up knowing exactly what to do.</span>
                </div>
              </li>
              <li className={styles.numberedItem}>
                <span className={styles.numberedIndex}>[02]</span>
                <div className={styles.numberedContent}>
                  <strong className={styles.numberedTitle}>Self-scheduling.</strong>
                  <span className={styles.numberedDesc}>We provide sign-up templates so team members can book their own time slot. No back-and-forth, no admin headaches on your end.</span>
                </div>
              </li>
              <li className={styles.numberedItem}>
                <span className={styles.numberedIndex}>[03]</span>
                <div className={styles.numberedContent}>
                  <strong className={styles.numberedTitle}>On-site hair and makeup.</strong>
                  <span className={styles.numberedDesc}>Optional professional hair and makeup available on the day. A popular add-on for leadership teams and client-facing roles.</span>
                </div>
              </li>
              <li className={styles.numberedItem}>
                <span className={styles.numberedIndex}>[04]</span>
                <div className={styles.numberedContent}>
                  <strong className={styles.numberedTitle}>New hires, covered.</strong>
                  <span className={styles.numberedDesc}>When you bring someone new on board, they can book a one-off session at our Toronto studio anytime. Same style, same quality, seamless match with the rest of your team.</span>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Team gallery 4 */}
      <section className={styles.teamGallery}>
        {[
          { src: '/corp-gallery/professional-headshot-woman-warm-smile-natural-light.jpg', alt: 'Headshot of a woman with long black hair in a black blazer and white top, smiling against a blue-grey background' },
          { src: '/corp-gallery/executive-headshot-man-silver-hair-distinguished.jpg', alt: 'Headshot of a woman with long brown hair in a burgundy top and fine gold necklace, smiling' },
          { src: '/corp-gallery/toronto-executive-headshot-woman-short-hair-modern.jpg', alt: 'Headshot of a man with short black hair and glasses in a navy suit and pale blue tie, with a composed expression' },
          { src: '/corp-gallery/corporate-headshot-man-turtleneck-editorial-toronto.jpg', alt: 'Headshot of a woman with long blonde hair tied back in a black blazer and cream blouse, smiling softly' },
          { src: '/corp-gallery/professional-headshot-woman-red-blazer-bold-toronto.jpg', alt: 'Toronto headshot of a woman with long dark hair in a navy top, smiling against a blue-grey background' },
          { src: '/corp-gallery/toronto-corporate-headshot-man-clean-crop-studio-light.jpg', alt: 'Headshot of a man with glasses and a goatee in a grey suit and blue tie, with a calm expression' },
          { src: '/corp-gallery/toronto-business-portrait-woman-statement-necklace.jpg', alt: 'Headshot of a woman with long dark hair in a black top and jacket, smiling against a blue-grey background' },
          { src: '/corp-gallery/corporate-portrait-man-casual-blazer-relaxed-studio.jpg', alt: 'Headshot of a man with black glasses in a dark grey suit and silver striped tie, smiling' },
          { src: '/corp-gallery/toronto-corporate-headshot-woman-layered-blazer-studio.jpg', alt: 'Headshot of a woman with long straight black hair in a grey pinstripe blazer, smiling against a blue-grey background' },
          { src: '/corp-gallery/business-headshot-man-patterned-shirt-approachable.jpg', alt: 'Headshot of a man with brown hair in a navy suit and navy tie, smiling broadly against a pale grey background' },
          { src: '/corp-gallery/professional-portrait-woman-dark-background-cinematic.jpg', alt: 'Headshot of a man with a full dark beard in a grey suit and striped tie, with a composed expression' },
          { src: '/corp-gallery/executive-portrait-man-slim-fit-suit-confident.jpg', alt: 'Headshot of a woman with long blonde hair in a black blazer, smiling against a pale grey background' },
        ].map((img, i) => (
          <div key={i} className={styles.teamGalleryItem}>
            <Photo src={img.src} alt={img.alt} fill sizes="(max-width: 768px) 50vw, 17vw" className={styles.teamGalleryImage} />
          </div>
        ))}
      </section>

      {/* Selected Clients */}
      <section className={styles.altSection}>
        <h2 className={styles.altHeading}>
          SELECTED CLIENTS<span className={styles.dot}>.</span>
        </h2>
        <div className={styles.altBody}>
          <p className={styles.altBodyLabel}>Clients</p>
          <div className={styles.altBodyText}>
            <p>We&apos;ve had the privilege of working with some of Toronto&apos;s leading organizations, from boutique firms to some of the city&apos;s largest practices. Many of our clients have been with us for over a decade as we&apos;ve helped them through rebrands, office expansions, and keeping their team photography consistent across the country.</p>
            <div className={styles.logoGrid}>
              {[
                { src: '/corp-logos/Osler,_Hoskin_&_Harcourt_Logo.svg.png', alt: 'Osler Hoskin & Harcourt', w: 3840, h: 1079 },
                { src: '/corp-logos/CIBC_logo_2021.svg.png',               alt: 'CIBC',                   w: 1280, h: 325  },
                { src: '/corp-logos/BCG_MONOGRAM.png',                     alt: 'BCG',                    w: 801,  h: 321  },
                { src: '/corp-logos/aird-berlis-logo.png',                 alt: 'Aird Berlis',            w: 336,  h: 85   },
                { src: '/corp-logos/StrategyCorp-Logo-e1573222091350.png', alt: 'StrategyCorp',           w: 771,  h: 587,  displayH: 70 },
                { src: '/corp-logos/ay_logos_black-1.png.webp',            alt: 'Avison Young',           w: 700,  h: 426,  displayH: 60 },
                { src: '/corp-logos/0348_637551846516900837.png',          alt: 'Torkin Manes',           w: 1000, h: 600,  displayH: 100 },
                { src: '/corp-logos/7shifts-logo.png',                          alt: '7shifts',                w: 900,  h: 200  },
                { src: '/corp-logos/EY_logo_2019.svg.png',                     alt: 'EY',                     w: 960,  h: 970,  displayH: 70 },
                { src: '/corp-logos/Egon_Zehnder_logo.svg.png',                alt: 'Egon Zehnder',           w: 1920, h: 321  },
                { src: '/corp-logos/WA_Logo_PMS_432C.png',                     alt: 'Wellington-Altus',       w: 800,  h: 246,  displayH: 65 },
                { src: '/corp-logos/eb958b14-0689-9fe8-8360-d893ed090f50.png', alt: 'Fengate',                w: 631,  h: 155  },
                { src: '/corp-logos/logo.png',                                 alt: 'Medcan',                 w: 1872, h: 710  },
                { src: '/corp-logos/maple-healthcare-logo.png',                alt: 'Maple',                  w: 732,  h: 300  },
                { src: '/corp-logos/goodmans-logo.png',                        alt: 'Goodmans LLP',           w: 574,  h: 222,  displayH: 60 },
              ].map((logo, i) => (
                <div key={i} className={styles.logoItem}>
                  <Image src={logo.src} alt={logo.alt} width={logo.w} height={logo.h} className={styles.logoImage} style={logo.displayH ? { height: logo.displayH } : undefined} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Request a Quote */}
      <section className={styles.altSection}>
        <h2 className={styles.altHeading}>
          REQUEST A QUOTE<span className={styles.dot}>.</span>
        </h2>
        <div className={styles.altBody}>
          <div className={styles.altBodyText}>
            <p>Send us an email and tell us a little about you, your company, and what you&apos;re looking to have done. Let us know the approximate number of people, your preferred dates, and whether you&apos;d like us to come to your office or shoot at our Toronto studio. We&apos;ll get back to you within 24 hours with a custom quote.</p>
            <a href="mailto:info@calvinthomas.ca" className={styles.email}>
              info@calvinthomas.ca
            </a>
          </div>
        </div>
      </section>

    </main>
  )
}
