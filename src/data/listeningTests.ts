export const listeningTests = {
  title: "IELTS Mock Test OS030 Listening",
  sections: [
    {
      id: 1,
      title: "Section 1: Questions 1-10",
      text: `
        <h3>Questions 1-5</h3>
        <p>Complete the form below.<br/>Write <strong>NO MORE THAN TWO WORDS OR A NUMBER</strong>.</p>
        <h4>SARAH’S HEALTH AND FITNESS CLUB MEMBERSHIP FORM</h4>
        <p>First name: Harry</p>
      `,
      questions: [
        {
          id: "q1",
          text: "Last name:",
          type: "text",
          correctAnswer: "Symonds"
        },
        {
          id: "q2",
          text: "Date of birth: 11th December",
          type: "text",
          correctAnswer: "1996"
        },
        {
          id: "q3",
          text: "Type of membership he chose:",
          type: "text",
          correctAnswer: "full time"
        },
        {
          id: "q4",
          text: "Activities: badminton and",
          type: "text",
          correctAnswer: "swimming"
        },
        {
          id: "q5",
          text: "Payment details: total – £450, to be paid",
          type: "text",
          correctAnswer: "monthly"
        },
        {
          id: "q6",
          text: "What exercises do you do regularly?",
          type: "text",
          correctAnswer: "jogging",
          instruction: "<h3>Questions 6-10</h3><p>Answer the questions below.<br/>Write <strong>NO MORE THAN TWO WORDS</strong> for each answer.</p><h4>Lifestyle questionnaire</h4>"
        },
        {
          id: "q7",
          text: "Do you have any injuries? He has a",
          type: "text",
          correctAnswer: "bad ankle"
        },
        {
          id: "q8",
          text: "What is your goal or target? To have a better",
          type: "text",
          correctAnswer: "fitness level"
        },
        {
          id: "q9",
          text: "What is your occupation? He is a",
          type: "text",
          correctAnswer: "charity worker"
        },
        {
          id: "q10",
          text: "How did you hear about the club?",
          type: "text",
          correctAnswer: "radio"
        }
      ]
    },
    {
      id: 2,
      title: "Section 2: Questions 11-20",
      text: `
        <h3>Questions 11-17</h3>
        <p>Answers the questions below:<br/>Write <strong>NO MORE THAN THREE WORDS</strong> for each answer.</p>
        <h4>Sea Life Centre – information</h4>
      `,
      questions: [
        {
          id: "q11",
          text: "What was the Sea Life Centre previously called?",
          type: "text",
          correctAnswer: "World of Water"
        },
        {
          id: "q12",
          text: "What is the newest attraction called?",
          type: "text",
          correctAnswer: "The Splash Ride"
        },
        {
          id: "q13",
          text: "When is the main feeding time?",
          type: "text",
          correctAnswer: "noon"
        },
        {
          id: "q14",
          text: "What can you do with a VIP ticket?",
          type: "text",
          correctAnswer: "feed the sharks"
        },
        {
          id: "q15",
          text: "What special event will the Sea Life Centre arrange for you?",
          type: "text",
          correctAnswer: "birthday party"
        },
        {
          id: "q16",
          text: "Where will the Petition for Animal Conservation be sent? To the",
          type: "text",
          correctAnswer: "the government"
        },
        {
          id: "q17",
          text: "What can you use to test what you have learned? The",
          type: "text",
          correctAnswer: "quiz"
        },
        {
          id: "q18",
          text: "You must not miss the",
          type: "select",
          options: ["A", "B", "C", "D", "E"],
          correctAnswer: "E",
          instruction: `
            <h3>Questions 18—20</h3>
            <p>What does the guide say about each attraction?<br/>
            Choose <strong>THREE</strong> answers from the box and write the correct letter A to E, next to questions 18-20</p>
            <div class="p-4 border rounded-md my-4 bg-muted/50">
              <p>A. Aquarium</p>
              <p>B. Crocodile Cave</p>
              <p>C. Penguin Park</p>
              <p>D. Seal Centre</p>
              <p>E. Turtle Town</p>
            </div>
          `
        },
        {
          id: "q19",
          text: "The ... is temporarily closed.",
          type: "select",
          options: ["A", "B", "C", "D", "E"],
          correctAnswer: "C"
        },
        {
          id: "q20",
          text: "There are large queues at the",
          type: "select",
          options: ["A", "B", "C", "D", "E"],
          correctAnswer: "A"
        }
      ]
    },
    {
      id: 3,
      title: "Section 3: Questions 21-30",
      text: `
        <h3>Questions 21-26</h3>
        <p>Choose the correct answer, A, B or C.</p>
      `,
      questions: [
        {
          id: "q21",
          text: "Dave Hadley says that the computer system has",
          type: "radio",
          options: [
            "A. too many users.",
            "B. never worked well.",
            "C. become outdated."
          ],
          correctAnswer: "C. become outdated." // Note: Answer key says just "C" or similar, but usually radio values match options. I'll handle this.
        },
        {
          id: "q22",
          text: "The main problem with the computer system is that it",
          type: "radio",
          options: [
            "A. is too slow",
            "B. stops working",
            "C. displays incorrect data"
          ],
          correctAnswer: "A. is too slow"
        },
        {
          id: "q23",
          text: "Timetabling has become an issue because",
          type: "radio",
          options: [
            "A. there is not enough time for anyone to do it.",
            "B. the system does not handle course options.",
            "C. the courses are constantly changing."
          ],
          correctAnswer: "B. the system does not handle course options."
        },
        {
          id: "q24",
          text: "To solve the timetabling issues, Randhir suggests that",
          type: "radio",
          options: [
            "A. students should create their own timetables",
            "B. Dave should have someone to assist him.",
            "C. the number of courses should be reduced."
          ],
          correctAnswer: "A. students should create their own timetables"
        },
        {
          id: "q25",
          text: "Randhir says that a new system may",
          type: "radio",
          options: [
            "A. need to be trialled.",
            "B. still to be trialled",
            "C. be more economical"
          ],
          correctAnswer: "C. be more economical"
        },
        {
          id: "q26",
          text: "Improving the existing system will take",
          type: "radio",
          options: [
            "A. a few weeks.",
            "B. four or five months.",
            "C. nine months"
          ],
          correctAnswer: "B. four or five months."
        },
        {
          id: "q27",
          text: "Get approval from senior",
          type: "text",
          correctAnswer: "management/managers",
          instruction: `
            <h3>Questions 27-30</h3>
            <p>Complete the flow-chart below.<br/>Write <strong>NO MORE THAN TWO WORDS</strong> for each answer.</p>
            <h4>Next steps</h4>
          `
        },
        {
          id: "q28",
          text: "Complete a ... form",
          type: "text",
          correctAnswer: "project request"
        },
        {
          id: "q29",
          text: "Book a ... with the systems analyst",
          type: "text",
          correctAnswer: "meeting"
        },
        {
          id: "q30",
          text: "Set up a ... with technologies team",
          type: "text",
          correctAnswer: "conference call"
        }
      ]
    },
    {
      id: 4,
      title: "Section 4: Questions 31-40",
      text: `
        <h3>Questions 31-40</h3>
        <p>Complete the notes below<br/>Write <strong>ONE WORD</strong> for each answer</p>
        <h4>Kite-making by the Maori people of New Zealand</h4>
        <p><strong>Making and appearance of the kites</strong></p>
        <p>The priests who made the kites had rules for size and scale</p>
      `,
      questions: [
        {
          id: "q31",
          text: "... was not allowed during kite’s preparation",
          type: "text",
          correctAnswer: "food"
        },
        {
          id: "q32",
          text: "Kites: often represented a bird, a god, or a",
          type: "text",
          correctAnswer: "hero"
        },
        {
          id: "q33",
          text: "had frames that were decorated with grasses and",
          type: "text",
          correctAnswer: "feathers"
        },
        {
          id: "q34",
          text: "Had a line of noisy ... attached to them",
          type: "text",
          correctAnswer: "shells"
        },
        {
          id: "q35",
          text: "Could be triangular, rectangular or",
          type: "text",
          correctAnswer: "Diamond"
        },
        {
          id: "q36",
          text: "Had patterns made from clay mixed with",
          type: "text",
          correctAnswer: "shark"
        },
        {
          id: "q37",
          text: "Sometimes had human-head masks with ... And a tattoo.",
          type: "text",
          correctAnswer: "teeth"
        },
        {
          id: "q38",
          text: "Purpose and functions of kites: A way of sending ... to the god",
          type: "text",
          correctAnswer: "messages"
        },
        {
          id: "q39",
          text: "A way of telling other villages that a ... was necessary",
          type: "text",
          correctAnswer: "meeting"
        },
        {
          id: "q40",
          text: "A means of ... if enemies were coming.",
          type: "text",
          correctAnswer: "escape"
        }
      ]
    }
  ]
};
