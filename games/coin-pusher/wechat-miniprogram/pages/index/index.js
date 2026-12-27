Page({
  data: {
    url: 'https://zhiweihao2-superagent.github.io/ruozhi-games/games/coin-pusher/'
  },
  onShareAppMessage() {
    return {
      title: '开局 30 币！敢不敢把前排金币塔拍下来？🪙',
      path: '/pages/index/index'
    };
  }
});
