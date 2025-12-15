export const readingTests = {
  General: {
    title: "General Training Reading Test",
    sections: [
      {
        id: 1,
        title: "Section 1: CORNWALL & Bees",
        text: `
          <h2>CORNWALL</h2>
          <p><strong>A love affair that lasts a lifetime</strong><br/>
          It’s hard not to fall in love with Cornwall. For some, it’s the happy memories of a childhood seaside holiday. For others, it’s the brief fling of a teenage summer. For most, it’s a passionate affair that lasts a lifetime… So let the affair begin!</p>
          
          <h3>Where is Cornwall?</h3>
          <p>Located in the far west of Great Britain, Cornwall is almost completely surrounded by the sea and has a magnificent 300-mile coastline. It is also the location of mainland Great Britain's most southerly promontory, The Lizard, and one of the UK’s most westerly points, Land's End.</p>
          
          <h3>What’s so special about it?</h3>
          <p>There are lots of things Cornwall is loved for; the dramatic coastline with its captivating fishing harbours; the spectacular beaches and the pounding surf that provide a natural playground for a variety of water sports; and of course the Cornish pasty and cream teas.</p>
          
          <h3>Expect the unexpected</h3>
          <p>But there are also lots of things about Cornwall that may surprise you. For instance, the wilderness of Bodmin Moor with its panorama of big skies. There's also the dynamic art scene found mainly in West Cornwall, inspired by the naturally stunning landscapes. More recently, Cornwall has become known for a food scene to rival London and beyond.</p>
          
          <h3>History and culture</h3>
          <p>Cornwall also has a tremendous history based on its Celtic roots; its Celtic Cornish culture; the warmth and friendliness of the people; and the Cornish language that can be seen in the village names. Cornwall is truly unique.</p>
          
          <p>Why not visit some of Cornwall's most iconic experiences. From towering castles, beautiful gardens and places steeped in legends and history, you'll be spoilt for choice. Here are a few to get you started.</p>
          
          <p><strong>Trebah Garden - near Falmouth</strong><br/>
          One of the great gardens of Cornwall and rated among the 80 finest gardens in the world, discover the magic of this beautiful Cornish valley garden with over four miles of footpath.</p>
          
          <p><strong>Lanhydrock - Bodmin</strong><br/>
          Lanhydrock boasts a magnificent late Victorian country house with gardens and the wooded estate. Discover two sides of Victorian life: those 'below stairs', and those ‘upstairs’.</p>
          
          <p><strong>Geevor Tin Mine - near Penzance</strong><br/>
          Geevor tin mine is one of the largest preserved mine sites in the country and a Cornish Mining World Heritage Site. Housed in two acres of listed buildings, Geevor’s collections and guides bring the story of Cornwall’s rich industrial past to life.</p>

          <hr class="my-8" />

          <h2>Bees</h2>
          <p>Worker bees are between 8-19mm in length. They are divided into three distinct parts; head, thorax, abdomen. They have an almost completely black head, a thorax that is golden brown and black with patches of orange, and yellow bands can be easily seen on the abdomen. At the front of the head are two antennae for sensing their environment.</p>
          
          <p>They have four single wings. The largest are called forewings and the smallest hindwings. The hind legs are specialized for collecting pollen - each leg is flattened to form a pollen basket near the end of each leg.</p>
          
          <p>Love them or hate them, we need bees to pollinate many important food crops, including most fruit and vegetables. Bee-pollinated crops are important sources of vitamins A and C, and minerals like calcium. By pollinating attractive wildflowers like bluebells and poppies, bees also help support the natural environment that people love – benefitting us culturally and economically, as well as ecologically. Calculations from the University of Reading show that £510 million of annual total crop sales in the UK are pollinated by bees and other insects.</p>
          
          <p>What would happen if there were suddenly no more bees to pollinate these crops? This is a question being asked by farmers, beekeepers, and scientists because bees are now dying in their millions and they want to know why.</p>
          
          <p>It’s widely recognised now that changes in agriculture are the main cause of bee decline across Europe. For example, hay meadows, which are full of many different plant species, have declined by 97 per cent since the 1930s, removing an important source of food for bees.</p>
          
          <p>This has happened because of the trend towards growing the same crop (monocultures) over large fields. This has reduced the diversity of flowers available and resulted in the removal of hedges. Species that have more specialised food needs, like the Shrill Carder Bee, have been particularly hard hit. It is now listed as an endangered species.</p>
          
          <p>With less hedges, bees find it more difficult to move between feeding and nesting sites. This is because hedges act as corridors for bees to move along, but with less hedges movement becomes more difficult.</p>
          
          <p>Pests and diseases are also a major threat to honey bees and other managed bees. The Varroa mite is thought to be one of the main causes of native honeybee loss. The impact on wild bees is harder to assess but ‘spill-over’ of diseases and pests between wild and managed bees has increasingly been observed.</p>
          
          <p>Climate change has an effect as it can alter the timing of plant flowering or the time that bees come out of hibernation, which means bees may emerge before there is enough food available.</p>
        `,
        questions: [
          {
            id: "q1",
            text: "Cornwall has stunning coastal views including the most ... point in Great Britain.",
            type: "text",
            correctAnswer: "southerly"
          },
          {
            id: "q2",
            text: "Apart from the coastal views, the amazing landscapes have inspired an unexpected but thriving ...",
            type: "text",
            correctAnswer: "art scene"
          },
          {
            id: "q3",
            text: "Cornwall can now be compared to ... for its food and amazing chefs.",
            type: "text",
            correctAnswer: "London"
          },
          {
            id: "q4",
            text: "One thing that makes Cornwall different from the rest of England is its ... heritage.",
            type: "text",
            correctAnswer: "Celtic"
          },
          {
            id: "q5",
            text: "The perfect place to discover insights into lifestyles from a bygone era is ...",
            type: "text",
            correctAnswer: "Lanhydrock"
          },
          {
            id: "q6",
            text: "The perfect place to discover insights into Cornwall's industrial past is a ...",
            type: "text",
            correctAnswer: "tin mine"
          },
          {
            id: "q7",
            text: "Apart from pollinating crops how else do bees help us?",
            type: "radio",
            options: ["A. economically", "B. culturally", "C. ecologically", "D. all of the above"],
            correctAnswer: "D. all of the above"
          },
          {
            id: "q8",
            text: "Why has the variety of flowers available for bees to pollinate fallen?",
            type: "radio",
            options: ["A. conservation measures", "B. less hedges", "C. fertilizers", "D. urban development"],
            correctAnswer: "B. less hedges"
          },
          {
            id: "q9",
            text: "There are many reasons for the decline in bees but what is one of the major reasons for shrinking numbers of native honey bees?",
            type: "radio",
            options: ["A. Varroa mites", "B. spill-over", "C. managed bees", "D. hard to assess"],
            correctAnswer: "A. Varroa mites"
          },
          {
            id: "q10",
            text: "Why might bees end their hibernation at a different time?",
            type: "radio",
            options: ["A. to pollinate more flowers", "B. to get more food", "C. climate change", "D. to emerge with other bees"],
            correctAnswer: "C. climate change"
          },
          {
            id: "q11",
            text: "Label the diagram: The largest wings are called ...",
            type: "text",
            correctAnswer: "forewings"
          },
          {
            id: "q12",
            text: "Label the diagram: At the front of the head are two ...",
            type: "text",
            correctAnswer: "antennae"
          },
          {
            id: "q13",
            text: "Label the diagram: The smallest wings are called ...",
            type: "text",
            correctAnswer: "hindwings"
          },
          {
            id: "q14",
            text: "Label the diagram: The hind legs form a ...",
            type: "text",
            correctAnswer: "pollen basket"
          }
        ]
      },
      {
        id: 2,
        title: "Section 2: The ABC's of CV Writing & Waiting at Jakarta Mahal",
        text: `
          <h2>THE ABC'S OF CV WRITING</h2>
          <p>Your Curriculum Vitae (CV) is one of the most important documents you will ever write. This summary of your academic and work history is an essential tool in your job search and commonly the first form of contact with a potential employer.</p>
          
          <p>With so many people in the job market it is your responsibility to ‘sell’ yourself, so before you put pen to paper, it is worthwhile taking time to carefully think about your approach. To assist you in this process we have listed the most common advice for preparing your CV below:</p>
          
          <p><strong>A</strong> Your main goal is to demonstrate a match between your accomplishments and the position you are applying for. The job description will outline the qualifications and requisites for the position, so read it carefully.</p>
          
          <p><strong>B</strong> Update your CV each time you apply for a job, specifically tailoring it to each position.</p>
          
          <p><strong>C</strong> If you are applying for a position in another country, present your academic and work achievements in terms your future employer will understand and demonstrate your familiarity with the culture and business practices, where possible.</p>
          
          <p><strong>D</strong> The format of your CV is always important. A clear, concise presentation will make your application stand out and be easier to read. A summary on page one, outlining your key strengths will draw attention to your best features. The use of bullet points in the formatting can not only contribute to brevity, but also increase the impact of your CV.</p>
          
          <p><strong>E</strong> Never send out a CV without a covering letter highlighting the areas of your CV that particularly relate to the job being advertised.</p>
          
          <p><strong>F</strong> In their enthusiasm for a particular position, some people may be tempted to exaggerate on their CVs. Employers are aware of this tendency and will check any claims you make concerning your experience, qualifications or remuneration levels. It pays to be truthful. If you are caught lying, your application will not be considered.</p>
          
          <p><strong>G</strong> Grammatical and spelling errors are unacceptable in a CV however, they are one of the most common problems. Your CV must have no mistakes and be attractively presented. A good strategy is to ask someone to check it for you before it is submitted to make sure it is error-free.</p>
          
          <p><strong>H</strong> If you have difficulty writing your CV and feel that it will detract from your job application, there are professional services that will assist you for a reasonable fee.</p>

          <hr class="my-8" />

          <h2>WAITING AT JAKARTA MAHAL</h2>
          <p>When you finally hear the words ‘Congratulations, you've been hired!’ from the supervisor of the famous Jakarta Mahal Indian Restaurant, you might wonder ‘Now what do I do?’</p>
          <p>On your first day, you will be assigned to an experienced employee who will act as your adviser for the first week. Your mentor will also take you on a tour of the restaurant to familiarise you with the layout. Once you know where everything is and have met the staff, you will be advised of the daily routine. An important key to success is to memorise this and faithfully adhere to it.</p>
          
          <p>Upon arrival at the restaurant, change into your uniform - ensure it is ironed and stain-free. Depending on the time of the day, you may be required to lay the tables and stock the service areas with supplies of coffee, tea, clean tableware and linen. Once those tasks are complete, familiarise yourself with the menu and any alterations made since you were last on duty. Pay particular attention to the daily specials and check the drinks menu and wine list. It may be necessary to consult with the head waiter about the dishes on offer so you can answer queries, which could include describing cooking methods and ingredients.</p>
          
          <p>Be on hand to greet the patrons, answer their questions, and escort them to their table. When everyone is seated and has a menu, take their drink orders and inform them of the specials of the day. Be prepared to make recommendations if requested to do so.</p>
          
          <p>Take the meal orders when the guests indicate they are ready and check to see if additional beverages are needed. When the meals are ready they should be served quickly and efficiently.</p>
          
          <p>A hallmark of an excellent waiter is table maintenance. During the meal ensure that empty glasses, dirty dishes and unused cutlery are removed. Also, be alert for anyone looking around in need of assistance.</p>
          
          <p>Be sure to check the bill before presenting it to the guests, making sure it is itemised and that the total and sales tax is correct. After you have collected payment and taken leave of your patrons, it is time to reset the table and begin again.</p>
        `,
        questions: [
          {
            id: "q15",
            text: "A CV is usually the initial ... made with a future boss.",
            type: "text",
            correctAnswer: "contact"
          },
          {
            id: "q16",
            text: "Writing a CV requires a well-considered ...",
            type: "text",
            correctAnswer: "approach"
          },
          {
            id: "q17",
            text: "All ... must show a relationship with the desired position.",
            type: "text",
            correctAnswer: "accomplishments"
          },
          {
            id: "q18",
            text: "The requirements of a position are explained in the ...",
            type: "text",
            correctAnswer: "job description"
          },
          {
            id: "q19",
            text: "In addition to a CV, applications must also include a ...",
            type: "text",
            correctAnswer: "covering letter"
          },
          {
            id: "q20",
            text: "If CV writing is too challenging, consider help from ...",
            type: "text",
            correctAnswer: "professional services"
          },
          {
            id: "q21",
            text: "Waiters must put on a clean ...",
            type: "text",
            correctAnswer: "uniform"
          },
          {
            id: "q22",
            text: "Become aware of any changes to ...",
            type: "text",
            correctAnswer: "the menu"
          },
          {
            id: "q23",
            text: "Prepare for questions about the menu by talking to the ...",
            type: "text",
            correctAnswer: "head waiter"
          },
          {
            id: "q24",
            text: "Tell guests about specials after they have been ...",
            type: "text",
            correctAnswer: "seated"
          },
          {
            id: "q25",
            text: "Once meal orders have been taken, inquire about ...",
            type: "text",
            correctAnswer: "additional beverages"
          },
          {
            id: "q26",
            text: "Writes all sales tax on ...",
            type: "text",
            correctAnswer: "the bill"
          },
          {
            id: "q27",
            text: "After guests have left, ...",
            type: "text",
            correctAnswer: "begin again"
          }
        ]
      },
      {
        id: 3,
        title: "Section 3: The History Of Early Cinema",
        text: `
          <h2>The history of early cinema</h2>
          <p>The history of the cinema in its first thirty years is one of major and, to this day, unparalleled expansion and growth. Beginning as something unusual in a handful of big cities - New York, London, Paris and Berlin - the new medium quickly found its way across the world, attracting larger and larger audiences wherever it was shown and replacing other forms of entertainment as it did so. As audiences grew, so did the places where films were shown, finishing up with the ‘great picture palaces’ of the 1920s, which rivalled, and occasionally superseded, theatres and opera-houses in terms of opulence and splendour. Meanwhile, films themselves developed from being short ‘attractions’ only a couple of minutes long, to the full-length feature that has dominated the world's screens up to the present day.</p>
          
          <p>Although French, German, American and British pioneers have all been credited with the invention of cinema, the British and the Germans played a relatively small role in its worldwide exploitation. It was above all the French, followed closely by the Americans, who were the most passionate exporters of the new invention, helping to start cinema in China, Japan, Latin America and Russia. In terms of artistic development it was again the French and the Americans who took the lead, though in the years before the First World War, Italy, Denmark and Russia also played a part.</p>
          
          <p>In the end, it was the United States that was to become, and remain, the largest single market for films. By protecting their own market and pursuing a vigorous export policy, the Americans achieved a dominant position in the world market by the start of the First World War. The centre of film-making had moved westwards, to Hollywood, and it was films from these new Hollywood studios that flooded onto the world’s film markets in the years after the First World War, and have done so ever since. Faced with total Hollywood domination, few film industries proved competitive. The Italian industry, which had pioneered the feature film with spectacular films like Quo vadis? (1913) and "Cabiria" (1914), almost collapsed. In Scandinavia, the Swedish cinema had a brief period of glory, notably with powerful epic films and comedies. Even the French cinema found itself in a difficult position. In Europe, only Germany proved industrially capable, while in the new Soviet Union and in Japan, the development of the cinema took place in conditions of commercial isolation.</p>
          
          <p>Hollywood took the lead artistically as well as industrially. Hollywood films appealed because they had better-constructed narratives, their special effects were more impressive, and the star system added a new dimension to the screen acting. If Hollywood did not have enough of its own resources, it had a great deal of money to buy up artists and technical innovations from Europe to ensure its continued dominance over present or future competition.</p>
          
          <p>From early cinema, it was only American slapstick comedy that successfully developed in both short and feature format. However, during this ëSilent Filmí era, animation, comedy, serials and dramatic features continued to thrive, along with factual films or documentaries, which acquired an increasing distinctiveness as the period progressed. It was also at this time that the avant-garde film first achieved commercial success, this time thanks almost exclusively to the French and the occasional German film.</p>
          
          <p>Of the countries which developed and maintained distinctive national cinemas in the silent period, the most important were France, Germany and the Soviet Union. Of these, the French displayed the most continuity, in spite of the war and post-war economic uncertainties. The German cinema, relatively insignificant in the pre-war years, exploded onto the world scene after 1919. Yet even they were both overshadowed by the Soviets after the 1917 Revolution. They turned their back on the past, leaving the style of the pre-war Russian cinema to the emigres who fled westwards to escape the Revolution.</p>
          
          <p>The other countries whose cinemas changed dramatically are: Britain, which had an interesting but undistinguished history in the silent period; Italy, which had a brief moment of international fame just before the war; the Scandinavian countries, particularly Denmark, which played a role in the development of silent cinema quite out of proportion to their small population; and Japan, where a cinema developed based primarily on traditional theatrical and, to a lesser extent, other art forms and only gradually adapted to western influence.</p>
        `,
        questions: [
          {
            id: "q28",
            text: "Which possible reason for American dominance of the film industry is given?",
            type: "radio",
            options: [
              "A. plenty of capital to purchase what it didn't have",
              "B. making films dealing with serious issues",
              "C. being first to produce a feature film",
              "D. well-written narratives",
              "E. the effect of the First World War",
              "F. excellent special effects"
            ],
            correctAnswer: "A. plenty of capital to purchase what it didn't have"
          },
          {
            id: "q29",
            text: "Which possible reason for American dominance of the film industry is given?",
            type: "radio",
            options: [
              "A. plenty of capital to purchase what it didn't have",
              "B. making films dealing with serious issues",
              "C. being first to produce a feature film",
              "D. well-written narratives",
              "E. the effect of the First World War",
              "F. excellent special effects"
            ],
            correctAnswer: "D. well-written narratives"
          },
          {
            id: "q30",
            text: "Which possible reason for American dominance of the film industry is given?",
            type: "radio",
            options: [
              "A. plenty of capital to purchase what it didn't have",
              "B. making films dealing with serious issues",
              "C. being first to produce a feature film",
              "D. well-written narratives",
              "E. the effect of the First World War",
              "F. excellent special effects"
            ],
            correctAnswer: "F. excellent special effects"
          },
          {
            id: "q31",
            text: "Which TWO types of film were not generally made in major studios?",
            type: "text",
            correctAnswer: "cartoons, serials"
          },
          {
            id: "q32",
            text: "Which type of film did America develop in both short and feature films?",
            type: "text",
            correctAnswer: "slapstick comedy"
          },
          {
            id: "q33",
            text: "Which type of film started to become profitable in the 'silent' period?",
            type: "text",
            correctAnswer: "avant-garde"
          },
          {
            id: "q34",
            text: "It helped other countries develop their own film industry.",
            type: "select",
            options: ["A. France", "B. Germany", "C. USA", "D. Denmark", "E. Sweden", "F. Japan", "G. Soviet Union", "H. Italy", "I. Britain", "J. China"],
            correctAnswer: "A. France"
          },
          {
            id: "q35",
            text: "It was the biggest producer of films.",
            type: "select",
            options: ["A. France", "B. Germany", "C. USA", "D. Denmark", "E. Sweden", "F. Japan", "G. Soviet Union", "H. Italy", "I. Britain", "J. China"],
            correctAnswer: "C. USA"
          },
          {
            id: "q36",
            text: "It was first to develop the 'feature' film.",
            type: "select",
            options: ["A. France", "B. Germany", "C. USA", "D. Denmark", "E. Sweden", "F. Japan", "G. Soviet Union", "H. Italy", "I. Britain", "J. China"],
            correctAnswer: "H. Italy"
          },
          {
            id: "q37",
            text: "It was responsible for creating stars.",
            type: "select",
            options: ["A. France", "B. Germany", "C. USA", "D. Denmark", "E. Sweden", "F. Japan", "G. Soviet Union", "H. Italy", "I. Britain", "J. China"],
            correctAnswer: "C. USA"
          },
          {
            id: "q38",
            text: "It made the most money from 'avant-garde' films.",
            type: "select",
            options: ["A. France", "B. Germany", "C. USA", "D. Denmark", "E. Sweden", "F. Japan", "G. Soviet Union", "H. Italy", "I. Britain", "J. China"],
            correctAnswer: "A. France"
          },
          {
            id: "q39",
            text: "It made movies based more on its own culture than outside influences.",
            type: "select",
            options: ["A. France", "B. Germany", "C. USA", "D. Denmark", "E. Sweden", "F. Japan", "G. Soviet Union", "H. Italy", "I. Britain", "J. China"],
            correctAnswer: "F. Japan"
          },
          {
            id: "q40",
            text: "It had a great influence on silent movies, despite its size.",
            type: "select",
            options: ["A. France", "B. Germany", "C. USA", "D. Denmark", "E. Sweden", "F. Japan", "G. Soviet Union", "H. Italy", "I. Britain", "J. China"],
            correctAnswer: "D. Denmark"
          }
        ]
      }
    ]
  },
  Academic: {
    title: "Academic Reading Test",
    sections: [
      {
        id: 1,
        title: "Section 1: Why we need to protect polar bears",
        text: `
          <p>Polar bears are being increasingly threatened by the effects of climate change, but their disappearance could have far-reaching consequences. They are uniquely adapted to the extreme conditions of the Arctic Circle, where temperatures can reach -40°C. One reason for this is that they have up to 11 centimetres of fat underneath their skin. Humans with comparative levels of adipose tissue would be considered obese and would be likely to suffer from diabetes and heart disease. Yet the polar bear experiences no such consequences.</p>
          <p>A 2014 study by Shi Ping Liu and colleagues sheds light on this mystery. They compared the genetic structure of polar bears with that of their closest relatives from a warmer climate, the brown bears. This allowed them to determine the genes that have allowed polar bears to survive in one of the toughest environments on Earth. Liu and his colleagues found the polar bears had a gene known as APoB, which reduces levels of low-density lipoproteins (LDLs) – a form of ‘bad’ cholesterol. In humans, mutations of this gene are associated with increased risk of heart disease. Polar bears may therefore be an important study model to understand heart disease in humans.</p>
          <p>The genome of the polar bear may also provide the solution for another condition, one that particularly affects our older generation: osteoporosis. This is a disease where bones show reduced density, usually caused by insufficient exercise, reduced calcium intake or food starvation. Bone tissue is constantly being remodelled, meaning that bone is added or removed, depending on nutrient availability and the stress that the bone is under. Female polar bears, however, undergo extreme conditions during every pregnancy. Once autumn comes around, these females will dig maternity dens in the snow and will remain there throughout the winter, both before and after the birth of their cubs. This process results in about six months of fasting, where the female bears have to keep themselves and their cubs alive, depleting their own calcium and calorie reserves. Despite this, their bones remain strong and dense.</p>
          <p>Physiologists Alanda Lennox and Allen Goodship found an explanation for this paradox in 2008. They discovered that pregnant bears were able to increase the density of their bones before they started to build their dens. In addition, six months later, when they finally emerged from the den with their cubs, there was no evidence of significant loss of bone density. Hibernating brown bears do not have this capacity and must therefore resort to major bone reformation in the following spring. If the mechanism of bone remodelling in polar bears can be understood, many bedridden humans, and even astronauts, could potentially benefit.</p>
          <p>The medical benefits of the polar bear for humanity certainly have their importance in our conservation efforts, but these should not be the only factors taken into consideration. We tend to want to protect animals we think are intelligent and possess emotions, such as elephants and primates. Bears, on the other hand, seem to be perceived as stupid and in many cases violent. And yet anecdotal evidence from the field challenges those assumptions, suggesting for example that polar bears have good problem-solving abilities. A male bear called GoGo in Tennoji Zoo, Osaka, has even been observed making use of a tool to manipulate his environment. The bear used a tree branch on multiple occasions to dislodge a piece of meat hung out of his reach. Problem-solving ability has also been witnessed in wild polar bears, although not as obviously as with GoGo. A calculated move by a male bear involved running and jumping onto barrels in an attempt to get to a photographer standing on a platform four metres high.</p>
          <p>In other studies, such as one by Alison Ames in 2008, polar bears showed deliberate and focused manipulation. For example, Ames observed bears putting objects in piles and then knocking them over in what appeared to be a game. The study demonstrates that bears are capable of agile and thought-out behaviours. These examples suggest bears have greater creativity and problem-solving abilities than previously thought.</p>
          <p>As for emotions, while the evidence is once again anecdotal, many bears have been seen to hit out at ice and snow – seemingly out of frustration – when they have just missed out on a kill. Moreover, polar bears can form unusual relationships with other species, including playing with the dogs used to pull sleds in the Arctic. Remarkably, one hand-raised polar bear called Agee has formed a close relationship with her owner Mark Dumas to the point where they even swim together. This is even more astonishing since polar bears are known to actively hunt humans in the wild.</p>
          <p>If climate change were to lead to their extinction, this would mean not only the loss of potential breakthroughs in human medicine, but more importantly, the disappearance of an intelligent, majestic animal.</p>
        `,
        questions: [
          {
            id: "q1",
            text: "Polar bears suffer from various health problems due to the build-up of fat under their skin.",
            type: "radio",
            options: ["TRUE", "FALSE", "NOT GIVEN"],
            correctAnswer: "FALSE"
          },
          {
            id: "q2",
            text: "The study done by Liu and his colleagues compared different groups of polar bears.",
            type: "radio",
            options: ["TRUE", "FALSE", "NOT GIVEN"],
            correctAnswer: "FALSE"
          },
          {
            id: "q3",
            text: "Liu and colleagues were the first researchers to compare polar bears and brown bears genetically.",
            type: "radio",
            options: ["TRUE", "FALSE", "NOT GIVEN"],
            correctAnswer: "NOT GIVEN"
          },
          {
            id: "q4",
            text: "Polar bears are able to control their levels of ‘bad’ cholesterol by genetic means.",
            type: "radio",
            options: ["TRUE", "FALSE", "NOT GIVEN"],
            correctAnswer: "TRUE"
          },
          {
            id: "q5",
            text: "Female polar bears are able to survive for about six months without food.",
            type: "radio",
            options: ["TRUE", "FALSE", "NOT GIVEN"],
            correctAnswer: "TRUE"
          },
          {
            id: "q6",
            text: "It was found that the bones of female polar bears were very weak when they came out of their dens in spring.",
            type: "radio",
            options: ["TRUE", "FALSE", "NOT GIVEN"],
            correctAnswer: "FALSE"
          },
          {
            id: "q7",
            text: "The polar bear’s mechanism for increasing bone density could also be used by people one day.",
            type: "radio",
            options: ["TRUE", "FALSE", "NOT GIVEN"],
            correctAnswer: "TRUE"
          },
          {
            id: "q8",
            text: "People think of bears as unintelligent and ...",
            type: "text",
            correctAnswer: "violent"
          },
          {
            id: "q9",
            text: "In Tennoji Zoo, a bear has been seen using a branch as a ...",
            type: "text",
            correctAnswer: "tool"
          },
          {
            id: "q10",
            text: "This allowed him to knock down some ...",
            type: "text",
            correctAnswer: "meat"
          },
          {
            id: "q11",
            text: "A wild polar bear worked out a method of reaching a platform where a ... was located.",
            type: "text",
            correctAnswer: "photographer"
          },
          {
            id: "q12",
            text: "Polar bears have displayed behaviour such as conscious manipulation of objects and activity similar to a ...",
            type: "text",
            correctAnswer: "game"
          },
          {
            id: "q13",
            text: "They may make movements suggesting ... if disappointed when hunting.",
            type: "text",
            correctAnswer: "frustration"
          }
        ]
      },
      {
        id: 2,
        title: "Section 2: Climate change reveals ancient artifacts in Norway’s glaciers",
        text: `
          <p><strong>A.</strong> Well above the tree-line in Norway’s highest mountains, ancient fields of ice are shrinking as Earth’s climate warms. As the ice has vanished, it has been giving up the treasures it has preserved in cold storage for the last 6,000 years – items such as ancient arrows and skis from Viking Age* traders. And those artifacts have provided archaeologists with some surprising insights into how ancient Norwegians made their livings.</p>
          <p><strong>B.</strong> Organic materials like textiles and hides are relatively rare finds at archaeological sites. This is because unless they’re protected from the microorganisms that cause decay, they tend no to last long. Extreme cold is one reliable way to keep artifacts relatively fresh for a few thousand years, but once thawed out, these materials experience degradation relatively swiftly. With climate change shrinking ice cover around the world, glacial archaeologists need to race the clock to find newly revealed artifacts, preserve them, and study them. If something fragile dries and is windblown it might very soon be lost to science, or an arrow might be exposed and then covered again by the next snow and remain well-preserved. The unpredictability means that glacial archaeologists have to be systematic in their approach to fieldwork.</p>
          <p><strong>C.</strong> Over a nine-year period, a team of archaeologists, which included Lars Pilø of Oppland County Council, Norway, and James Barrett of the McDonald Institute for Archaeological Research, surveyed patches of ice in Oppland, an area of south-central Norway that is home to some of the country’s highest mountains. Reindeer once congregated on these ice patches in the later summer months to escape biting insects, and from the late Stone Age**, hunters followed. In addition, trade routes threaded through the mountain passes of Oppland, linking settlements in Norway to the rest of Europe. The slow but steady movement of glaciers tends to destroy anything at their bases, so the team focused on stationary patches of ice, mostly above 1,400 metres. That ice is found amid fields of frost-weathered boulders, fallen rocks, and exposed bedrock that for nine months of the year is buried beneath snow. ‘Fieldwork is hard work – hiking with all our equipment, often camping on permafrost – but very rewarding. You’re rescuing the archaeology, bringing the melting ice to wider attention, discovering a unique environmental history and really connecting with the natural environment,’ says Barrett.</p>
          <p><strong>D.</strong> At the edges of the contracting ice patches, archaeologists found more than 2,000 artifacts, which formed a material record that ran from 4,000 BCE to the beginnings of the Renaissance in the 14th century. Many of the artifacts are associated with hunting. Hunters would have easily misplaced arrows and they often discarded broken bows rather than take them all the way home. Other items could have been used by hunters traversing the high mountain passes of Oppland: all-purpose items like tools, skis, and horse tack.</p>
          <p><strong>E.</strong> Barrett’s team radiocarbon-dated 153 of the artifacts and compared those dates to the timing of major environmental changes in the region – such as periods of cooling or warming – and major social and economic shifts – such as the growth of farming settlements and the spread of international trade networks leading up to the Viking Age. They found that some periods had produced lots of artifacts, which indicates that people had been pretty active in the mountains during those times. But there were few or no signs of activity during other periods.</p>
          <p><strong>F.</strong> What was surprising, according to Barrett, was the timing of these periods. Oppland’s mountains present daunting terrain and in periods of extreme cold, glaciers could block the higher mountain passes and make travel in the upper reaches of the mountains extremely difficult. Archaeologists assumed people would stick to lower elevations during a time like the Late Antique Little Ice Age, a short period of deeper-than-usual cold from about 536-600 CE. But it turned out that hunters kept regularly venturing into the mountains even when the climate turned cold, based on the amount of stuff they had apparently dropped there. ‘Remarkably, though, the finds from the ice may have continued through this period, perhaps suggesting that the importance of mountain hunting increased to supplement failing agricultural harvests in times of low temperatures,’ says Barrett. A colder turn in the Scandinavian climate would likely have meant widespread crop failures, so more people would have depended on hunting to make up for those losses.</p>
          <p><strong>G.</strong> Many of the artifacts Barrett’s team recovered date from the beginning of the Viking Age, the 700s through to the 900s CE. Trade networks connecting Scandinavia with Europe and the Middle East were expanding around this time. Although we usually think of ships when we think of Scandinavian expansion, these recent discoveries show that plenty of goods travelled on overland routes, like the mountain passes of Oppland. And growing Norwegian towns, along with export markets, would have created a booming demand for hides to fight off the cold, as well as antlers to make useful things like combs. Business must have been good for hunters.</p>
          <p><strong>H.</strong> Norway’s mountains are probably still hiding a lot of history – and prehistory – in remote ice patches. When Barrett’s team looked at the dates for their sample of 153 artifacts, they noticed a gap with almost no artifacts from about 3,800 to 2,200 BCE. In fact, archaeological finds from that period are rare all over Norway. The researchers say that could be because many of those artifacts have already disintegrated or are still frozen in the ice. That means archaeologists could be extracting some of those artifacts from retreating ice in years to come.</p>
        `,
        questions: [
          {
            id: "q14",
            text: "Which section contains an explanation for weapons being left behind in the mountains?",
            type: "select",
            options: ["A", "B", "C", "D", "E", "F", "G", "H"],
            correctAnswer: "D"
          },
          {
            id: "q15",
            text: "Which section contains a reference to the physical difficulties involved in an archaeological expedition?",
            type: "select",
            options: ["A", "B", "C", "D", "E", "F", "G", "H"],
            correctAnswer: "C"
          },
          {
            id: "q16",
            text: "Which section contains an explanation of why less food may have been available?",
            type: "select",
            options: ["A", "B", "C", "D", "E", "F", "G", "H"],
            correctAnswer: "F"
          },
          {
            id: "q17",
            text: "Which section contains a reference to the possibility of future archaeological discoveries?",
            type: "select",
            options: ["A", "B", "C", "D", "E", "F", "G", "H"],
            correctAnswer: "H"
          },
          {
            id: "q18",
            text: "Which section contains examples of items that would have been traded?",
            type: "select",
            options: ["A", "B", "C", "D", "E", "F", "G", "H"],
            correctAnswer: "G"
          },
          {
            id: "q19",
            text: "Which section contains a reference to the pressure archaeologists are under to work quickly?",
            type: "select",
            options: ["A", "B", "C", "D", "E", "F", "G", "H"],
            correctAnswer: "B"
          },
          {
            id: "q20",
            text: "Organic materials have little protection against ...",
            type: "text",
            correctAnswer: "microorganisms"
          },
          {
            id: "q21",
            text: "In the past, there were trade routes through these mountains and ... gathered there in the summer months.",
            type: "text",
            correctAnswer: "reindeer"
          },
          {
            id: "q22",
            text: "They gathered there to avoid being attacked by ... on lower ground.",
            type: "text",
            correctAnswer: "insects"
          },
          {
            id: "q23",
            text: "Which statement does the writer make about the discoveries of Barrett’s team?",
            type: "radio",
            options: [
              "A. Artifacts found in the higher mountain passes were limited to skiing equipment.",
              "B. Hunters went into the mountains even during periods of extreme cold.",
              "C. The number of artifacts from certain time periods was relatively low.",
              "D. Radiocarbon dating of artifacts produced some unreliable results.",
              "E. More artifacts were found in Oppland than at any other mountain site."
            ],
            correctAnswer: "B"
          },
          {
            id: "q24",
            text: "Which statement does the writer make about the discoveries of Barrett’s team?",
            type: "radio",
            options: [
              "A. Artifacts found in the higher mountain passes were limited to skiing equipment.",
              "B. Hunters went into the mountains even during periods of extreme cold.",
              "C. The number of artifacts from certain time periods was relatively low.",
              "D. Radiocarbon dating of artifacts produced some unreliable results.",
              "E. More artifacts were found in Oppland than at any other mountain site."
            ],
            correctAnswer: "C"
          },
          {
            id: "q25",
            text: "Which statement does the writer make about the Viking Age?",
            type: "radio",
            options: [
              "A. Hunters at this time benefited from an increased demand for goods.",
              "B. The beginning of the period saw the greatest growth in the wealth of Vikings.",
              "C. Vikings did not rely on ships alone to transport goods.",
              "D. Norwegian towns at this time attracted traders from around the world.",
              "E. Vikings were primarily interested in their trading links with the Middle East."
            ],
            correctAnswer: "A"
          },
          {
            id: "q26",
            text: "Which statement does the writer make about the Viking Age?",
            type: "radio",
            options: [
              "A. Hunters at this time benefited from an increased demand for goods.",
              "B. The beginning of the period saw the greatest growth in the wealth of Vikings.",
              "C. Vikings did not rely on ships alone to transport goods.",
              "D. Norwegian towns at this time attracted traders from around the world.",
              "E. Vikings were primarily interested in their trading links with the Middle East."
            ],
            correctAnswer: "C"
          }
        ]
      },
      {
        id: 3,
        title: "Section 3: How to make wise decisions",
        text: `
          <p>Across cultures, wisdom has been considered one of the most revered human qualities. Although the truly wise may seem few and far between, empirical research examining wisdom suggests that it isn’t an exceptional trait possessed by a small handful of bearded philosophers after all – in fact, the latest studies suggest that most of us have the ability to make wise decisions, given the right context.</p>
          <p>‘It appears that experiential, situational, and cultural factors are even more powerful in shaping wisdom than previously imagined,’ says Associate Professor Igor Grossmann of the University of Waterloo in Ontario, Canada. ‘Recent empirical findings from cognitive, developmental, social, and personality psychology cumulatively suggest that people’s ability to reason wisely varies dramatically across experiential and situational contexts. Understanding the role of such contextual factors offers unique insights into understanding wisdom in daily life, as well as how it can be enhanced and taught.’</p>
          <p>It seems that it’s not so much that some people simply possess wisdom and others lack it, but that our ability to reason wisely depends on a variety of external factors. ‘It is impossible to characterize thought processes attributed to wisdom without considering the role of contextual factors,’ explains Grossmann. ‘In other words, wisdom is not solely an “inner quality” but rather unfolds as a function of situations people happen to be in. Some situations are more likely to promote wisdom than others.’</p>
          <p>Coming up with a definition of wisdom is challenging, but Grossmann and his colleagues have identified four key characteristics as part of a framework of wise reasoning. One is intellectual humility or recognition of the limits of our own knowledge, and another is appreciation of perspectives wider than the issue at hand. Sensitivity to the possibility of change in social relations is also key, along with compromise or integration of different attitudes and beliefs.</p>
          <p>Grossmann and his colleagues have also found that one of the most reliable ways to support wisdom in our own day-to-day decisions is to look at scenarios from a third-party perspective, as though giving advice to a friend. Research suggests that when adopting a first-person viewpoint we focus on ‘the focal features of the environment’ and when we adopt a third-person, ‘observer’ viewpoint we reason more broadly and focus more on interpersonal and moral ideals such as justice and impartiality. Looking at problems from this more expansive viewpoint appears to foster cognitive processes related to wise decisions.</p>
          <p>What are we to do, then, when confronted with situations like a disagreement with a spouse or negotiating a contract at work, that require us to take a personal stake? Grossmann argues that even when we aren’t able to change the situation, we can still evaluate these experiences from different perspectives.</p>
          <p>For example, in one experiment that took place during the peak of a recent economic recession, graduating college seniors were asked to reflect on their job prospects. The students were instructed to imagine their career either ‘as if you were a distant observer’ or ‘before your own eyes as if you were right there’. Participants in the group assigned to the ‘distant observer’ role displayed more wisdom-related reasoning (intellectual humility and recognition of change) than did participants in the control group.</p>
          <p>In another study, couples in long-term romantic relationships were instructed to visualize an unresolved relationship conflict either through the eyes of an outsider or from their own perspective. Participants then discussed the incident with their partner for 10 minutes, after which they wrote down their thoughts about it. Couples in the ‘other’s eyes’ condition were significantly more likely to rely on wise reasoning – recognizing others’ perspectives and searching for a compromise – compared to the couples in the egocentric condition.</p>
          <p>‘Ego-decentering promotes greater focus on others and enables a bigger picture, conceptual view of the experience, affording recognition of intellectual humility and change,’ says Grossmann.</p>
          <p>We might associate wisdom with intelligence or particular personality traits, but research shows only a small positive relationship between wise thinking and crystallized intelligence and the personality traits of openness and agreeableness. ‘It is remarkable how much people can vary in their wisdom from one situation to the next, and how much stronger such contextual effects are for understanding the relationship between wise judgment and its social and affective outcomes as compared to the generalized “traits”,’ Grossmann explains. ‘That is, knowing how wisely a person behaves in a given situation is more informative for understanding their emotions or likelihood to forgive [or] retaliate as compared to knowing whether the person may be wise “in general”.’</p>
        `,
        questions: [
          {
            id: "q27",
            text: "What point does the writer make in the first paragraph?",
            type: "radio",
            options: [
              "A. Wisdom appears to be unique to the human race.",
              "B. A basic assumption about wisdom may be wrong.",
              "C. Concepts of wisdom may depend on the society we belong to.",
              "D. There is still much to be discovered about the nature of wisdom."
            ],
            correctAnswer: "B"
          },
          {
            id: "q28",
            text: "What does Igor Grossmann suggest about the ability to make wise decisions?",
            type: "radio",
            options: [
              "A. It can vary greatly from one person to another.",
              "B. Earlier research into it was based on unreliable data.",
              "C. The importance of certain influences on it was underestimated.",
              "D. Various branches of psychology define it according to their own criteria."
            ],
            correctAnswer: "C"
          },
          {
            id: "q29",
            text: "According to the third paragraph, Grossmann claims that the level of wisdom an individual shows...",
            type: "radio",
            options: [
              "A. can be greater than they think it is.",
              "B. will be different in different circumstances.",
              "C. may be determined by particular aspects of their personality.",
              "D. should develop over time as a result of their life experiences."
            ],
            correctAnswer: "B"
          },
          {
            id: "q30",
            text: "What is described in the fifth paragraph?",
            type: "radio",
            options: [
              "A. a difficulty encountered when attempting to reason wisely",
              "B. an example of the type of person who is likely to reason wisely",
              "C. a controversial view about the benefits of reasoning wisely",
              "D. a recommended strategy that can help people to reason wisely"
            ],
            correctAnswer: "D"
          },
          {
            id: "q31",
            text: "It is important to have a certain degree of ... regarding the extent of our knowledge.",
            type: "select",
            options: ["A. opinions", "B. confidence", "C. view", "D. modesty", "E. problems", "F. objectivity", "G. fairness", "H. experiences", "I. range", "J. reasons"],
            correctAnswer: "D. modesty"
          },
          {
            id: "q32",
            text: "And to take into account ... which may not be the same as our own.",
            type: "select",
            options: ["A. opinions", "B. confidence", "C. view", "D. modesty", "E. problems", "F. objectivity", "G. fairness", "H. experiences", "I. range", "J. reasons"],
            correctAnswer: "A. opinions"
          },
          {
            id: "q33",
            text: "We should also be able to take a broad ... of any situation.",
            type: "select",
            options: ["A. opinions", "B. confidence", "C. view", "D. modesty", "E. problems", "F. objectivity", "G. fairness", "H. experiences", "I. range", "J. reasons"],
            correctAnswer: "C. view"
          },
          {
            id: "q34",
            text: "Grossmann also believes that it is better to regard scenarios with ...",
            type: "select",
            options: ["A. opinions", "B. confidence", "C. view", "D. modesty", "E. problems", "F. objectivity", "G. fairness", "H. experiences", "I. range", "J. reasons"],
            correctAnswer: "F. objectivity"
          },
          {
            id: "q35",
            text: "By avoiding the first-person perspective, we focus more on ... and on other moral ideals.",
            type: "select",
            options: ["A. opinions", "B. confidence", "C. view", "D. modesty", "E. problems", "F. objectivity", "G. fairness", "H. experiences", "I. range", "J. reasons"],
            correctAnswer: "G. fairness"
          },
          {
            id: "q36",
            text: "Students participating in the job prospects experiment could choose one of two perspectives to take.",
            type: "radio",
            options: ["TRUE", "FALSE", "NOT GIVEN"],
            correctAnswer: "FALSE"
          },
          {
            id: "q37",
            text: "Participants in the couples experiment were aware that they were taking part in a study about wise reasoning.",
            type: "radio",
            options: ["TRUE", "FALSE", "NOT GIVEN"],
            correctAnswer: "NOT GIVEN"
          },
          {
            id: "q38",
            text: "In the couples experiments, the length of the couples’ relationships had an impact on the results.",
            type: "radio",
            options: ["TRUE", "FALSE", "NOT GIVEN"],
            correctAnswer: "NOT GIVEN"
          },
          {
            id: "q39",
            text: "In both experiments, the participants who looked at the situation from a more detached viewpoint tended to make wiser decisions.",
            type: "radio",
            options: ["TRUE", "FALSE", "NOT GIVEN"],
            correctAnswer: "TRUE"
          },
          {
            id: "q40",
            text: "Grossmann believes that a person’s wisdom is determined by their intelligence to only a very limited extent.",
            type: "radio",
            options: ["TRUE", "FALSE", "NOT GIVEN"],
            correctAnswer: "TRUE"
          }
        ]
      }
    ]
  }
};
