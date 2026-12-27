
export const CASE001 = {
  id: "BF-001",
  title: "The Vanishing Hour",
  location: "Blackwood Hotel",
  date: "October 17, 1949",
  classification: "STRICTLY CONFIDENTIAL",

  briefing: {
    summary:
      "Adrian Bell, a guest at the Blackwood Hotel, has disappeared. The register records his departure. The night manager insists no checkout took place.",
    objective:
      "Reconstruct Adrian Bell's final night, discover who altered the hotel records, and establish how he left the building.",
    opening:
      "A room left untouched. A clock that refuses to tell the truth. A photograph nobody remembers taking. Somewhere inside the Blackwood Hotel, the truth has been carefully rearranged."
  },

  // THE FOUR MAIN INVESTIGATION AREAS
  locations: [
    {
      id: "room307",
      name: "Room 307",
      subtitle: "The Missing Guest's Room",
      description:
        "Adrian Bell's last registered room. His belongings remain, but the guest himself is nowhere to be found.",
      atmosphere: "A cold room, an unmade bed, and the smell of rain.",
      unlocked: true,
      objects: [
        "photograph",
        "maintenanceNote",
        "luggageTag",
        "letter"
      ]
    },
    {
      id: "corridor",
      name: "East Corridor",
      subtitle: "The Passage Nobody Remembers",
      description:
        "A narrow corridor connecting the guest rooms to the hotel's service entrance.",
      atmosphere:
        "The silence here feels deliberate. At the far end, an old clock has stopped.",
      unlocked: false,
      objects: [
        "corridorClock",
        "serviceDoor"
      ]
    },
    {
      id: "reception",
      name: "Reception",
      subtitle: "The Hotel's Official Record",
      description:
        "The reception desk holds the guest register, key cabinet, and the records of that night's staff.",
      atmosphere:
        "Everything appears orderly. Almost too orderly.",
      unlocked: false,
      objects: [
        "guestRegister",
        "originalRegister",
        "keyCabinet",
        "keyLog"
      ]
    },
    {
      id: "lobby",
      name: "Main Lobby",
      subtitle: "The Last Public Appearance",
      description:
        "The hotel's grand lobby. Guests, staff, and visitors passed through here that evening.",
      atmosphere:
        "A beautiful room concealing an ugly secret.",
      unlocked: false,
      objects: [
        "lobbyPhotograph",
        "porterLedger"
      ]
    }
  ],

  // OBJECTS THAT CAN BE INSPECTED
  objects: {
    photograph: {
      name: "The Unclaimed Photograph",
      type: "photograph",
      description:
        "A photograph of the Blackwood Hotel lobby. The clock in the background reads 11:17. A blurred figure stands near the eastern passage.",
      detail:
        "The photograph has no date written on it. Its lower-right corner is damp, although the remaining paper is dry.",
      interaction:
        "The clock is clearly visible. The figure near the eastern passage is too blurred to identify.",
      evidenceId: "E-001"
    },

    maintenanceNote: {
      name: "The Maintenance Note",
      type: "document",
      description:
        "A maintenance slip hidden behind a loose panel in Room 307.",
      detail:
        "It records that the east corridor clock stopped at 11:17 on October 14. The repair was postponed.",
      interaction:
        "The clock was already stopped three days before Adrian Bell disappeared.",
      evidenceId: "E-002"
    },

    luggageTag: {
      name: "The Torn Luggage Tag",
      type: "physical",
      description:
        "A torn hotel luggage tag wedged beneath the wardrobe.",
      detail:
        "The number 42 is written on the tag. A second handwritten mark appears to read 'S.C.'",
      interaction:
        "The initials may identify the member of staff who handled the luggage.",
      evidenceId: "E-003"
    },

    letter: {
      name: "The Unsent Letter",
      type: "document",
      description:
        "An unfinished letter concealed inside the writing desk.",
      detail:
        "The final readable sentence states: 'If the register is changed, look at the original.'",
      interaction:
        "The writer seems to have expected someone to alter the hotel's official records.",
      evidenceId: "E-004"
    },

    corridorClock: {
      name: "The Stopped Clock",
      type: "mechanical",
      description:
        "An old clock mounted on the east corridor wall.",
      detail:
        "Its hands are frozen at 11:17. The maintenance slip confirms that it stopped three days before the disappearance.",
      interaction:
        "The clock cannot establish when the photograph was taken.",
      evidenceId: "E-005"
    },

    serviceDoor: {
      name: "The Eastern Service Door",
      type: "physical",
      description:
        "A narrow door leading from the east corridor towards the hotel's service exit.",
      detail:
        "The lock shows recent signs of use. The door can be opened with the hotel's service key.",
      interaction:
        "This passage provides a route that avoids the main reception desk.",
      evidenceId: "E-006"
    },

    guestRegister: {
      name: "The Guest Register",
      type: "document",
      description:
        "The official register records Adrian Bell as having checked out.",
      detail:
        "The entry lists a checkout time of 11:17. The ink looks noticeably darker than the surrounding entries.",
      interaction:
        "The entry appears to have been added separately from the original handwriting.",
      evidenceId: "E-007"
    },

    originalRegister: {
      name: "The Original Carbon Copy",
      type: "document",
      description:
        "A carbon duplicate of the hotel's original guest register, stored separately from the public copy.",
      detail:
        "Adrian Bell's checkout field is blank. No departure was recorded on the original carbon sheet.",
      interaction:
        "The official register was changed after the original record had been made.",
      evidenceId: "E-008"
    },

    keyCabinet: {
      name: "The Key Cabinet",
      type: "physical",
      description:
        "A wooden cabinet containing numbered hotel keys.",
      detail:
        "The service key is missing from its assigned hook.",
      interaction:
        "The missing key corresponds to the eastern service door.",
      evidenceId: "E-009"
    },

    keyLog: {
      name: "The Key Issue Ledger",
      type: "document",
      description:
        "A small staff ledger recording the issue and return of hotel keys.",
      detail:
        "The service key was signed out by Silas Crowe on the night Adrian Bell disappeared. No return entry is recorded.",
      interaction:
        "The key record connects the night manager to the service passage.",
      evidenceId: "E-010"
    },

    lobbyPhotograph: {
      name: "The Lobby Photograph",
      type: "photograph",
      description:
        "A wider photograph of the lobby, recovered from the hotel's photographic records.",
      detail:
        "The eastern passage can be seen in the background. A figure wearing the night manager's distinctive long coat appears near the service entrance.",
      interaction:
        "The figure's clothing resembles the coat described by the chambermaid.",
      evidenceId: "E-011"
    },

    porterLedger: {
      name: "The Porter's Luggage Ledger",
      type: "document",
      description:
        "A handwritten record of luggage handled by the hotel's porter.",
      detail:
        "Luggage tag 42 was collected by Silas Crowe. The guest's signature is absent from the collection record.",
      interaction:
        "The luggage was handled by the manager rather than collected through the ordinary guest procedure.",
      evidenceId: "E-012"
    }
  },

  // EVIDENCE THAT THE PLAYER CAN COLLECT
  evidence: [
    {
      id: "E-001",
      objectId: "photograph",
      title: "The Unclaimed Photograph",
      category: "Photographic",
      location: "Room 307",
      observation:
        "The lobby clock reads 11:17. A blurred figure stands near the eastern passage.",
      question:
        "Can the photograph establish the actual time of the disappearance?",
      unlocks: ["corridor"],
      related: ["E-002", "E-005"]
    },
    {
      id: "E-002",
      objectId: "maintenanceNote",
      title: "The Maintenance Note",
      category: "Documentary",
      location: "Room 307",
      observation:
        "The east corridor clock stopped at 11:17 on October 14.",
      question:
        "Why does the photograph show the same time three days later?",
      unlocks: ["corridor"],
      related: ["E-001", "E-005"]
    },
    {
      id: "E-003",
      objectId: "luggageTag",
      title: "The Torn Luggage Tag",
      category: "Physical",
      location: "Room 307",
      observation:
        "The tag bears the number 42 and the initials S.C.",
      question:
        "Who handled the luggage associated with this tag?",
      unlocks: ["lobby"],
      related: ["E-012"]
    },
    {
      id: "E-004",
      objectId: "letter",
      title: "The Unsent Letter",
      category: "Documentary",
      location: "Room 307",
      observation:
        "The writer specifically warns that the hotel register may be changed.",
      question:
        "Where can the original record be found?",
      unlocks: ["reception"],
      related: ["E-007", "E-008"]
    },
    {
      id: "E-005",
      objectId: "corridorClock",
      title: "The Stopped Clock",
      category: "Mechanical",
      location: "East Corridor",
      observation:
        "The clock's hands have remained at 11:17 since October 14.",
      question:
        "What does this reveal about the photograph's apparent timestamp?",
      unlocks: [],
      related: ["E-001", "E-002"]
    },
    {
      id: "E-006",
      objectId: "serviceDoor",
      title: "The Eastern Service Door",
      category: "Physical",
      location: "East Corridor",
      observation:
        "The service door provides a route out of the hotel without passing reception.",
      question:
        "Who had access to this passage?",
      unlocks: ["reception"],
      related: ["E-009", "E-010"]
    },
    {
      id: "E-007",
      objectId: "guestRegister",
      title: "The Altered Guest Register",
      category: "Documentary",
      location: "Reception",
      observation:
        "The public register records a checkout at 11:17 in different ink.",
      question:
        "Does the original record support this departure?",
      unlocks: [],
      related: ["E-008"]
    },
    {
      id: "E-008",
      objectId: "originalRegister",
      title: "The Original Carbon Copy",
      category: "Documentary",
      location: "Reception",
      observation:
        "The original carbon copy contains no checkout entry for Adrian Bell.",
      question:
        "Who added the departure to the public register?",
      unlocks: [],
      related: ["E-007", "E-010"]
    },
    {
      id: "E-009",
      objectId: "keyCabinet",
      title: "The Missing Service Key",
      category: "Physical",
      location: "Reception",
      observation:
        "The service key is missing from the cabinet.",
      question:
        "Who signed out the key?",
      unlocks: [],
      related: ["E-010", "E-006"]
    },
    {
      id: "E-010",
      objectId: "keyLog",
      title: "The Key Issue Ledger",
      category: "Documentary",
      location: "Reception",
      observation:
        "Silas Crowe signed out the service key. No return was recorded.",
      question:
        "How does the key record connect Crowe to the disappearance?",
      unlocks: ["lobby"],
      related: ["E-006", "E-009", "E-008"]
    },
    {
      id: "E-011",
      objectId: "lobbyPhotograph",
      title: "The Lobby Photograph",
      category: "Photographic",
      location: "Main Lobby",
      observation:
        "A figure in a distinctive long coat appears near the eastern passage.",
      question:
        "Can the figure be connected to one of the hotel employees?",
      unlocks: [],
      related: ["E-010"]
    },
    {
      id: "E-012",
      objectId: "porterLedger",
      title: "The Porter's Luggage Ledger",
      category: "Documentary",
      location: "Main Lobby",
      observation:
        "Luggage tag 42 was collected by Silas Crowe, without Adrian Bell's signature.",
      question:
        "Why did the night manager handle the missing guest's luggage?",
      unlocks: [],
      related: ["E-003", "E-010", "E-008"]
    }
  ],

  // WITNESSES AND THEIR STATEMENTS
  witnesses: [
    {
      id: "silas",
      name: "Silas Crowe",
      role: "Night Manager",
      description:
        "A composed and formal man responsible for the hotel's night operations.",
      firstStatement:
        "Mr. Bell did not complete a checkout. I saw no reason to believe he had left the premises.",
      questions: [
        {
          id: "key",
          prompt: "The service key was signed out under your name.",
          response:
            "I sign out keys regularly. That does not mean I used this particular one.",
          requires: ["E-010"],
          contradiction:
            "The key ledger records his name, while the service door evidence establishes that the key was needed to use the passage."
        },
        {
          id: "register",
          prompt: "The original register contains no checkout entry.",
          response:
            "The public register is the hotel's official record. I cannot explain every clerical difference.",
          requires: ["E-008"],
          contradiction:
            "The public register contains an entry absent from the original carbon copy."
        },
        {
          id: "luggage",
          prompt: "Why did you collect luggage tag 42?",
          response:
            "I was assisting with routine hotel matters. I do not recall the details.",
          requires: ["E-012"],
          contradiction:
            "The porter ledger records the manager collecting the luggage without the guest's signature."
        }
      ]
    },

    {
      id: "evelyn",
      name: "Evelyn Hart",
      role: "Receptionist",
      description:
        "The evening receptionist. She appears nervous whenever the register is mentioned.",
      firstStatement:
        "I was at the reception desk for most of the evening. Mr. Bell's departure was not processed in the usual way.",
      questions: [
        {
          id: "entry",
          prompt: "Did you write the checkout entry?",
          response:
            "No. The handwriting is not mine. Mr. Crowe asked me to leave the register on his desk.",
          requires: ["E-007"],
          contradiction:
            "Her statement supports the discovery that the public entry was added separately."
        },
        {
          id: "original",
          prompt: "Did you know about the carbon copy?",
          response:
            "Yes. It is kept separately. I was told not to touch it after that evening.",
          requires: ["E-008"],
          contradiction:
            "Her account supports the existence of an original record that was not altered."
        }
      ]
    },

    {
      id: "thomas",
      name: "Thomas Reed",
      role: "Hotel Porter",
      description:
        "A long-serving porter who knows the hotel's corridors and service entrances.",
      firstStatement:
        "I did not carry Mr. Bell's luggage out that night. The manager took care of it himself.",
      questions: [
        {
          id: "tag",
          prompt: "Do you recognise luggage tag 42?",
          response:
            "Yes. That tag belonged to the luggage recorded for Mr. Bell.",
          requires: ["E-003"],
          contradiction:
            "The tag links the room discovery to the porter's luggage record."
        },
        {
          id: "collection",
          prompt: "Who collected the luggage?",
          response:
            "Mr. Crowe. I remember because it was unusual for him to handle luggage personally.",
          requires: ["E-012"],
          contradiction:
            "The manager personally handled the luggage rather than following the usual porter procedure."
        }
      ]
    }
  ],

  // DEDUCTIONS THE PLAYER MUST ESTABLISH
  deductions: [
    {
      id: "clock",
      title: "The False Timestamp",
      prompt:
        "Why can't the photograph's clock prove when it was taken?",
      requires: ["E-001", "E-002"],
      answer:
        "The corridor clock stopped three days before the disappearance. The photograph's 11:17 display is not a reliable timestamp.",
      unlocks: ["E-005"]
    },
    {
      id: "register",
      title: "The Altered Departure",
      prompt:
        "What proves that Adrian Bell's checkout was fabricated?",
      requires: ["E-007", "E-008"],
      answer:
        "The public register contains a checkout entry that does not appear in the original carbon copy.",
      unlocks: []
    },
    {
      id: "access",
      title: "The Service Passage",
      prompt:
        "Who can be connected to the eastern service passage?",
      requires: ["E-006", "E-009", "E-010"],
      answer:
        "The service key was missing, and the key ledger records Silas Crowe signing it out.",
      unlocks: []
    },
    {
      id: "luggage",
      title: "The Unusual Luggage Collection",
      prompt:
        "Who handled Adrian Bell's luggage?",
      requires: ["E-003", "E-012"],
      answer:
        "The luggage tag and porter's ledger connect the missing guest's luggage to Silas Crowe.",
      unlocks: []
    }
  ],

  // FINAL CASE SUBMISSION
  solution: {
    culprit: "silas",
    guest: "Adrian Bell",
    motive:
      "Adrian Bell discovered that Silas Crowe had been falsifying the hotel's accounts. Crowe wanted to prevent the discovery from becoming public.",
    method:
      "Crowe used the eastern service passage and its duplicate key while arranging for Bell's luggage to be moved. He then altered the public guest register to create the appearance of an ordinary checkout.",
    truth:
      "Bell arranged to leave the hotel unseen after discovering the financial fraud. Crowe helped conceal the departure and falsified the records. The stopped clock and photograph were misleading clues, not proof of the departure time.",
    requiredEvidence: [
      "E-008",
      "E-010",
      "E-012"
    ],
    requiredDeductions: [
      "register",
      "access",
      "luggage"
    ]
  }
};
