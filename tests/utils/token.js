let token = '';
let userId = 0;
let pelangganId = 0;
let tagihanId = 0;

module.exports = {
  getToken: () => token,
  setToken: (val) => token = val,

  getUserId: () => userId,
  setUserId: (val) => userId = val,

  getPelangganId: () => pelangganId,
  setPelangganId: (val) => pelangganId = val,

  getTagihanId: () => tagihanId,
  setTagihanId: (val) => tagihanId = val,
};
