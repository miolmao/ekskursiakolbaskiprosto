var APP_DATA = {
  "scenes": [
    {
      "id": "0-",
      "name": "дверь/вход",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 480,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.5852763166462296,
          "pitch": 0.7550411209929386,
          "rotation": 0,
          "target": "1-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-",
      "name": "вошли",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 480,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.4691628011322333,
          "pitch": 0.7487563804631225,
          "rotation": 0,
          "target": "0-"
        },
        {
          "yaw": -1.963467247636956,
          "pitch": 0.5239540484870435,
          "rotation": 0,
          "target": "2---"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -0.2095388312809554,
          "pitch": 0.4547711995742887,
          "title": "Стулья",
          "text": "стулья"
        }
      ]
    },
    {
      "id": "2---",
      "name": "прошли к раковине",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 480,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.1427027660691014,
          "pitch": 0.6042717707715788,
          "rotation": 0,
          "target": "1-"
        },
        {
          "yaw": -0.508751057570958,
          "pitch": 0.6692344401303476,
          "rotation": 0,
          "target": "3-"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 2.1436543969663697,
          "pitch": 0.49704928976979446,
          "title": "раковины",
          "text": "мыть руки, мясо, трупы"
        }
      ]
    },
    {
      "id": "3-",
      "name": "печка",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 480,
      "initialViewParameters": {
        "yaw": 2.018404705862963,
        "pitch": 0.7740450684587401,
        "fov": 1.3926760049349705
      },
      "linkHotspots": [
        {
          "yaw": 2.6763383543426187,
          "pitch": 0.8547814867868375,
          "rotation": 0,
          "target": "2---"
        },
        {
          "yaw": -1.0944446504234016,
          "pitch": 0.636359181273324,
          "rotation": 0,
          "target": "4-testo"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -2.1477993366347636,
          "pitch": 0.24427608386340083,
          "title": "печка",
          "text": "там вас будут готовить, по желанию колбасу"
        }
      ]
    },
    {
      "id": "4-testo",
      "name": "testo",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 480,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.663922241930644,
          "pitch": 0.6341740703507348,
          "rotation": 0,
          "target": "3-"
        },
        {
          "yaw": -0.51176028582322,
          "pitch": 0.5256032262157859,
          "rotation": 0,
          "target": "5---"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5---",
      "name": "угол миксеры дрындындындын",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 480,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -3.101400756848067,
          "pitch": 0.8201917503531178,
          "rotation": 0,
          "target": "4-testo"
        },
        {
          "yaw": -0.24030364408820049,
          "pitch": 0.6881765795134065,
          "rotation": 6.283185307179586,
          "target": "6---"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6---",
      "name": "весы холодильник угол",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 480,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.052336820989232535,
          "pitch": 0.6289070839335089,
          "rotation": 0,
          "target": "7---"
        },
        {
          "yaw": -2.8245911890656785,
          "pitch": 0.761923966533633,
          "rotation": 0,
          "target": "5---"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7---",
      "name": "холодильник угол доска",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 480,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -3.036169395447896,
          "pitch": 0.7220988965398245,
          "rotation": 0,
          "target": "6---"
        },
        {
          "yaw": 1.0208422365461551,
          "pitch": 0.5914024875279189,
          "rotation": 0,
          "target": "8-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-",
      "name": "хылыдильники",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 480,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.3754606525881243,
          "pitch": 0.637389912855653,
          "rotation": 0,
          "target": "7---"
        },
        {
          "yaw": 0.22224857056914793,
          "pitch": 0.6937366222728709,
          "rotation": 0,
          "target": "1-"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
