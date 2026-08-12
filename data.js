var APP_DATA = {
  "scenes": [
    {
      "id": "0-dining",
      "name": "dining",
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
        "yaw": 0.7773427976190224,
        "pitch": 0.07989994566512415,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": 1.4315300188329765,
          "pitch": 0.5590920152070318,
          "rotation": 9.42477796076938,
          "target": "0-dining"
        },
        {
          "yaw": 1.402155647015439,
          "pitch": -0.10910424791191176,
          "rotation": 6.283185307179586,
          "target": "1-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-living",
      "name": "living",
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
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": 0.011625229200005194,
          "pitch": 0,
          "rotation": 0,
          "target": "0-dining"
        },
        {
          "yaw": 0.01384581688366815,
          "pitch": 0.34531861842284783,
          "rotation": 3.141592653589793,
          "target": "1-living"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "living dining",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
