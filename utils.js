exports.getPicnicProbability = function (temp, precip, humidity, wind) {
  if (temp >= 60 && temp <= 85 && precip <= 25 && humidity <= 85 && wind <= 15) {
    return 'ideal';
  } else if (temp >= 60 - 5 && temp <= 85 + 5 && precip <= 25 + 5 && humidity <= 85 + 5 && wind <= 15 + 5) {
    return 'fair';
  } else {
    return 'poor';
  }
}

exports.getHistoricPicnicProbability = function (temp, precip, wind) {
  if (temp >= 60 && temp <= 85 && precip == 0 && wind <= 15) {
    return 'ideal';
  } else if (temp >= 60 - 5 && temp <= 85 + 5 && precip == 0 && wind <= 15 + 5) {
    return 'fair';
  } else {
    return 'poor';
  }
}