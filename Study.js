const life = document.querySelector('.timeAdd');
let goals = [
  {
    Header: 'FRESHMAN FOUNDATION & CSP MASTERY (Sept 2026 – Aug 2027)',
    Goal: 'Anatomy & Character Art (SMART)',
    GoalText: '[S] Specific: Overcome anatomy hesitation using Clip Studio Paint\'s 3D pose models. • [M] Measurable: Complete 50 anatomy studies in CSP & 12 character/AU artworks. • [A] Achievable: Realistic pacing tailored to my energy. • [R] Relevant: Pairs strong color rendering with solid anatomy. • [T] Time-Bound: August 2027 (End of Freshman Year).',
    Goal2: 'Academics & Tool Mastery (SMART)',
    Goal2Text: '[S] Specific: Pass all Freshman Multimedia Arts courses while transitioning into CSP & Photoshop. • [M] Measurable: Zero failed or dropped units. • [A] Achievable: Built directly on CIIT studio courses. • [R] Relevant: Core foundation for digital art & character design. • [T] Time-Bound: August 2027.',
    Goal3: 'Fitness: Sleeper Build & Defined Waistline (SMART)',
    Goal3Text: '[S] Specific: Establish a consistent gym split for a sleeper build & toned waistline. • [M] Measurable: 2–3 gym sessions/week focusing on core stability, back/shoulder definition & waist measurements. • [A] Achievable: Balanced alongside studio workload. • [R] Relevant: Builds physical stamina for drawing, cosplay & maimai. • [T] Time-Bound: August 2027.',
    Year: 2026


  },
  {
    Header: 'CAPSTONE, OJT, PORTFOLIO & HUSTLE (Sept 2027 – 2030 Graduation)',
    Goal: 'Capstone Research & Production (SMART)',
    GoalText: '[S] Specific: Successfully defend and pass my Multimedia Arts capstone research. • [M] Measurable: Pass capstone defense with a visual-heavy thesis/production. • [A] Achievable: Use my visual diagramming strengths to structure the study. • [R] Relevant: Complete my degree requirements while creating a capstone showcase that proves you can turn complex ideas into clear visual frameworks. • [T] Time-Bound: College Graduation in 2030.',
    Goal2: ' Polychroma Games  OJT & Game/Character Portfolio (SMART)',
    Goal2Text: '[S] Specific: Target a Polychroma Games OJT and build a strong game/character portfolio. • [M] Measurable: Complete a 15-piece game/character portfolio (CSP + Photoshop) and submit a  Polychroma Games  OJT application. • [A] Achievable: Use CIIT\'s  Polychroma Games partnership and studio foundation. • [R] Relevant: Bridges my digital character design skills directly into the game/multimedia industry. • [T] Time-Bound: College Graduation in 2030.',
    Goal3: 'Side Hustle & Gym Progressive Overload (SMART)',
    Goal3Text: '[S] Specific: Scale commissions & Buy & Sell shop while maintaining progressive overload in the gym for a sculpted sleeper build. • [M] Measurable: Complete 25+ commissions, 50+ Buy & Sell transactions, and consistent weekly workouts hitting personal strength milestones & target waist fit. • [A] Achievable: Built on my passion for fashion/cosplay design and established gym split. • [R] Relevant: Grows independent creative income while sustaining physical stamina and confidence. • [T] Time-Bound: College Graduation in 2030.',
    Year: '2027 - 2030'
  },
  {
    Header: 'STUDIO ENTRY & ORIGINAL AU (2030 – 2032)',
    Goal: 'Junior Character Concept Artist / 2D Illustrator at  Polychroma Games  (SMART)',
    GoalText: '[S] Specific: Land Junior Character Concept Artist / 2D Illustrator role at  Polychroma Games . • [M] Measurable: Secure a full-time  Polychroma Games   contract (treating any art-test "no\'s" as feedback). • [A] Achievable: Backed by my Multimedia Arts degree and OJT network. • [R] Relevant: Fulfill my mission of turning complex ideas into clear visual frameworks in a professional studio pipeline. • [T] Time-Bound: December 2032.',
    Goal2: 'Original AU Visual Zine / Webcomic (SMART)',
    Goal2Text: '[S] Specific: Publish an original Alternate Universe (AU) visual zine or webcomic. • [M] Measurable: Complete a 40-page illustrated AU book/zine using Clip Studio Paint comic and layout tools. • [A] Achievable: Built on my character design strengths and CSP layout workflow. • [R] Relevant: Showcases my original storytelling and worldbuilding alongside studio work. • [T] Time-Bound: December 2032.',
    Goal3: 'Studio-Proof Fitness & Posture Routine (SMART)',
    Goal3Text: '[S] Specific: Sustain a studio-proof fitness routine during full-time production hours. • [M] Measurable: Maintain a 3x/week strength and core routine protecting posture during full-time studio desk hours. • [A] Achievable: Built on my established gym habit from college. • [R] Relevant: Protects physical health and energy without sacrificing well-being to studio crunch. • [T] Time-Bound: December 2032.',
    Year: 2030
  },
   {
    Header: 'SENIOR ARTIST & INDEPENDENT BRAND (2033 – 2036)',
    Goal: 'Senior Character Designer / Lead Concept Artist (SMART)',
    GoalText: '[S] Specific: Advance to Senior Character Designer / Lead Concept Artist. • [M] Measurable: Lead visuals on 3+ major game titles and mentor 10+ junior artists. • [A] Achievable: Built on 10 years of digital skill, studio pipeline experience, and discipline. • [R] Relevant: Achieves my 10-year vision as a visionary learner and unshakeable achiever in game art. • [T] Time-Bound: December 2036.',
    Goal2: 'Independent Fashion-and-Art Brand (SMART)',
    Goal2Text: '[S] Specific: Launch an independent fashion-and-art brand featuring original IP and cosplay apparel. • [M] Measurable: Design and release 2 seasonal capsule collections. • [A] Achievable: Combines my character/fashion design expertise, Buy & Sell business sense, and industry experience. • [R] Relevant: Brings my original IP and cosplay fashion designs to life as an independent creative brand. • [T] Time-Bound: December 2036.',
    Goal3: 'Long-Term Fitness & Aesthetic Consistency (SMART)',
    Goal3Text: '[S] Specific: Model and embody my own aesthetic through long-term fitness consistency. • [M] Measurable: Maintain my 10-year strength and waistline conditioning baseline. • [A] Achievable: Grounded in a decade of consistent training discipline. • [R] Relevant: Sustains lifelong health, confidence, and stamina to model my own brand designs. • [T] Time-Bound: December 2036.',
    Year: 2036
    }

]

function formatSmartText(text) {
  if (!text) return '';
  if (!text.includes('[S]')) return text; // Keeps normal text untouched (like 2027-2029 placeholders)

  return text
    .split(' • ')
    .map((part) => {
      // Splits "[S] Specific: Description..." into badge + description
      const match = part.match(/^(\[[SMART]\]\s*[^:]+:)\s*(.*)$/);
      if (match) {
        return `<span class="smartItem">
                  <strong class="smartTag">${match[1]}</strong> 
                  <span class="textTag">${match[2]}</span>
                </span>`;
      }
      return `<span class="smartItem">${part}</span>`;
    })
    .join('');
}


life.innerHTML = goals.map((goal) => {
  let {Header, Goal, GoalText, Goal2, Goal2Text, Goal3, Goal3Text, Year} = goal;
  let addGoalHtml = Goal3 === '' ? '' : `   <div class="timeItems timeD" id="Story">
                                        <p class="timeD">${Goal3}</p>
                                    </div>`;
  let addGoalTextHtml = Goal3Text === '' ?  '' : `    <div class="timeText">
                                        ${formatSmartText(Goal3Text)}
                                    </div>
                                    ` ;
  return `    <div class="timeAdd">
      <div class="timeContainer"></div>
      
      <div class="sideItemsWrap">
        <div class="lifeGoalsWrap">
          <div class="timeItems lifeGoals" id="Life">${Header}</div>
          <div class="arrowline"><div class="arrow"></div></div>
        </div>

        <div class="sideItems">
          <div class="timeItems" id="Goal">
            <p class="timeD">${Goal}</p>
          </div>
          <div class="timeText">
            ${formatSmartText(GoalText)}
          </div>

          <div class="timeItems timeD" id="Story">
            <p class="timeD">${Goal2}</p>
          </div>
          <div class="timeText">
            ${formatSmartText(Goal2Text)}
          </div>

          ${addGoalHtml}
          ${addGoalTextHtml}
        </div>
      </div>

      <div class="yearLine">${Year}</div>
    </div>`;
}).join('');