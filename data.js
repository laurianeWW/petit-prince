var APP_DATA = {
  "scenes": [
    {
      "id": "0-bas-centre-face",
      "name": "bas centre face",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.06889544648768897,
        "pitch": 0.005764906056727526,
        "fov": 1.6313838466324468
      },
      "linkHotspots": [
        {
          "yaw": -0.8701209632676825,
          "pitch": 0.2095619166567122,
          "rotation": 0,
          "target": "1-bas-droite"
        },
        {
          "yaw": -0.10121544166746688,
          "pitch": -0.1466180146036269,
          "rotation": 0,
          "target": "2-haut-centre"
        },
        {
          "yaw": 0.2523180088313275,
          "pitch": 0.12045607691888094,
          "rotation": 0,
          "target": "6-bas-centre"
        },
        {
          "yaw": 1.124265293041848,
          "pitch": 0.2752675181853661,
          "rotation": 0,
          "target": "5-bas-gauche"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-bas-droite",
      "name": "bas droite",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1774,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.8483857088203486,
          "pitch": 0.1557094283430125,
          "rotation": 0,
          "target": "0-bas-centre-face"
        },
        {
          "yaw": 0.5450875722321307,
          "pitch": 0.04650206415789526,
          "rotation": 0,
          "target": "5-bas-gauche"
        },
        {
          "yaw": -0.28777428234118396,
          "pitch": 0.10719887456724919,
          "rotation": 0,
          "target": "6-bas-centre"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-haut-centre",
      "name": "haut centre",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1774,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.42773458146035104,
          "pitch": 0.18841742689393826,
          "rotation": 0,
          "target": "3-balcon-gauche"
        },
        {
          "yaw": 0.7058600972836047,
          "pitch": 0.06705800188250777,
          "rotation": 0,
          "target": "4-balcon-droite"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-balcon-gauche",
      "name": "balcon gauche",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.6283316024340095,
          "pitch": 0.03790414539704301,
          "rotation": 0,
          "target": "4-balcon-droite"
        },
        {
          "yaw": 0.727732619609947,
          "pitch": 0.19671445915783536,
          "rotation": 0,
          "target": "2-haut-centre"
        },
        {
          "yaw": -0.2527380077611294,
          "pitch": 0.34356486806535536,
          "rotation": 0,
          "target": "1-bas-droite"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-balcon-droite",
      "name": "balcon droite",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.1213049444432865,
          "pitch": 0.055523325542342405,
          "rotation": 0,
          "target": "3-balcon-gauche"
        },
        {
          "yaw": -1.996028614029635,
          "pitch": 0.07084582855153165,
          "rotation": 0,
          "target": "2-haut-centre"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-bas-gauche",
      "name": "bas gauche",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.6313838466324468
      },
      "linkHotspots": [
        {
          "yaw": 0.27105062826727533,
          "pitch": 0.04548146917256801,
          "rotation": 0,
          "target": "6-bas-centre"
        },
        {
          "yaw": -0.3248717449465257,
          "pitch": 0.05869626928725147,
          "rotation": 0,
          "target": "1-bas-droite"
        },
        {
          "yaw": -0.6823167702929087,
          "pitch": 0.17993448828598702,
          "rotation": 0,
          "target": "0-bas-centre-face"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-bas-centre",
      "name": "bas centre",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.7764193918018911,
          "pitch": 0.1350566220838818,
          "rotation": 0,
          "target": "5-bas-gauche"
        },
        {
          "yaw": -0.28690322641864974,
          "pitch": 0.1092714489334714,
          "rotation": 0,
          "target": "1-bas-droite"
        },
        {
          "yaw": -2.3263806826210587,
          "pitch": -0.4193824364793244,
          "rotation": 0,
          "target": "3-balcon-gauche"
        },
        {
          "yaw": -1.0769396437854972,
          "pitch": 0.11780659926114367,
          "rotation": 0,
          "target": "0-bas-centre-face"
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
