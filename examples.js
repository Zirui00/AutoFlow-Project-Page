// Prediction order: AutoFlow, Flow Head, Transfusion. Grounding coordinates use the 256px input grid.
const showcase = {
  "ground": [
    {
      "id": "elephants",
      "alt": "Two elephants in a forest clearing",
      "dataset": "RefCOCO+ · testB",
      "prompt": "elephant without tusks",
      "target": [
        141,
        73,
        230,
        172
      ],
      "boxes": [
        [
          137,
          73,
          231,
          174
        ],
        [
          37,
          60,
          129,
          187
        ],
        [
          37,
          71,
          109,
          175
        ]
      ],
      "iou": [
        0.9281,
        0.0,
        0.0
      ]
    },
    {
      "id": "sheep",
      "alt": "Two sheep in a field",
      "dataset": "RefCOCO+ · testB",
      "prompt": "sheep eating grass",
      "target": [
        19,
        81,
        99,
        240
      ],
      "boxes": [
        [
          12,
          80,
          102,
          252
        ],
        [
          115,
          40,
          202,
          230
        ],
        [
          141,
          101,
          255,
          245
        ]
      ],
      "iou": [
        0.8217,
        0.0,
        0.0
      ]
    },
    {
      "id": "chair",
      "alt": "A living room with chairs and a staircase",
      "dataset": "RefCOCO · val",
      "prompt": "pale green chair",
      "target": [
        5,
        159,
        83,
        251
      ],
      "boxes": [
        [
          5,
          160,
          85,
          252
        ],
        [
          130,
          170,
          188,
          255
        ],
        [
          198,
          131,
          255,
          245
        ]
      ],
      "iou": [
        0.9543,
        0.0,
        0.0
      ]
    },
    {
      "id": "vases",
      "alt": "Dark green vases with white flowers",
      "dataset": "RefCOCO · val",
      "prompt": "right most vase",
      "target": [
        162,
        142,
        251,
        219
      ],
      "boxes": [
        [
          162,
          144,
          251,
          217
        ],
        [
          152,
          53,
          251,
          168
        ],
        [
          165,
          77,
          221,
          178
        ]
      ],
      "iou": [
        0.9481,
        0.1453,
        0.1921
      ]
    }
  ],
  "questions": [
    {
      "id": "backpack",
      "alt": "A cyclist with a blue backpack",
      "dataset": "GQA",
      "prompt": "The male person is carrying what animal?",
      "answers": [
        "dog",
        "horse",
        "horse"
      ]
    },
    {
      "id": "clock",
      "alt": "A clock tower against the sky",
      "dataset": "VQAv2",
      "prompt": "What time is it?",
      "answers": [
        "1:15",
        "1:30",
        "12:55"
      ]
    },
    {
      "id": "skate",
      "alt": "A person in motion above a blue ramp",
      "dataset": "VQAv2",
      "prompt": "What is he doing?",
      "answers": [
        "skateboarding",
        "playing frisbee",
        "eating"
      ]
    }
  ],
  "counting": [
    {
      "id": "bears",
      "alt": "Bear sculptures in a display",
      "dataset": "TallyQA",
      "prompt": "How many bears are shown?",
      "answers": [
        "2",
        "3",
        "3"
      ]
    },
    {
      "id": "books",
      "alt": "A collection of book covers",
      "dataset": "CountBench",
      "prompt": "How many books are there in the image?",
      "answers": [
        "10",
        "2",
        "0"
      ]
    },
    {
      "id": "skaters",
      "alt": "Skaters on a street at night",
      "dataset": "TallyQA",
      "prompt": "How many skaters?",
      "answers": [
        "3",
        "2",
        "1"
      ]
    }
  ],
  "captions": [
    {
      "id": "dogs",
      "alt": "Two dogs running in snow",
      "dataset": "Flickr30k",
      "answers": [
        "Two dogs running in the snow.",
        "A brown dog and a woman in a white coat are walking in the snow.",
        "A dog running in the snow."
      ]
    },
    {
      "id": "bird",
      "alt": "A yellow bird perched on a metal cage",
      "dataset": "NoCaps",
      "answers": [
        "A yellow bird sitting on top of a metal cage.",
        "A banana hanging from a metal bar in a kitchen.",
        "A man with a toothbrush in his mouth."
      ]
    },
    {
      "id": "soccer",
      "alt": "A soccer player kicking a ball",
      "dataset": "Flickr30k",
      "answers": [
        "A man in a white uniform is kicking a soccer ball.",
        "A man in white is trying to tackle a man in blue who is trying to run with the ball.",
        "Two men, one in a white uniform and one in a red uniform, are playing a game of football."
      ]
    }
  ],
  "navigation": [
    {
      "id": "nav-227",
      "label": "5 × 5",
      "answer": "D,D,R,D,R",
      "note": "The player moves down twice before turning right below the hole. The last right turn reaches the gift."
    },
    {
      "id": "nav-113",
      "label": "4 × 4",
      "answer": "U,L,L,D",
      "note": "A hole blocks the direct path to the gift. The route goes around it using the top row."
    },
    {
      "id": "nav-87",
      "label": "3 × 3",
      "answer": "U,R,R,U",
      "note": "The lower and upper rows are blocked. The player crosses the middle row and turns up at the edge."
    }
  ],
  "puzzles": [
    {
      "id": "jigsaw-297",
      "label": "Temple",
      "answer": "231",
      "note": "The dark sky sits above the domes. The hillside continues below the building."
    },
    {
      "id": "jigsaw-337",
      "label": "Street",
      "answer": "1432",
      "note": "The two patches of sky meet across the top. The yellow line on the road connects the bottom pieces."
    },
    {
      "id": "jigsaw-302",
      "label": "Skyline",
      "answer": "312",
      "note": "The roof caps the tower in the middle strip. The hedge belongs at the bottom."
    }
  ]
};
