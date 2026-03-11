var bandSelect = document.getElementById("bandSelect");
var artistSelect = document.getElementById("artistSelect");
var bandsData = {};

var xhr = new XMLHttpRequest();
xhr.open("GET", "rockbands.json");
xhr.send();

xhr.onreadystatechange = function () {
  if (xhr.readyState == 4 && xhr.status == 200) {
    bandsData = JSON.parse(xhr.responseText);

    for (var bandName in bandsData) {
      var opt = document.createElement("option");

      opt.value = bandName;
      opt.innerHTML = bandName;

      bandSelect.appendChild(opt);
    }
  }
};

bandSelect.onchange = function () {
  var selectedBand = this.value;

  artistSelect.innerHTML = "";

  var defaultOpt = document.createElement("option");
  defaultOpt.innerHTML = "Please select";
  artistSelect.appendChild(defaultOpt);

  if (selectedBand && bandsData[selectedBand]) {
    var arr = bandsData[selectedBand];

    for (var i = 0; i < arr.length; i++) {
      var artistObj = arr[i];

      var opt = document.createElement("option");
      opt.value = artistObj.value;
      opt.innerHTML = artistObj.name;

      artistSelect.appendChild(opt);
    }
  }
};

artistSelect.onchange = function () {
  var artistUrl = this.value;
  if (artistUrl && artistUrl !== "Please select") {
    window.open(artistUrl, "_blank");
  }
};
