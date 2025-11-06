
export function loginPromise(username) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === "admin") {
        const key = "KEY-" + Math.random().toString(36).substring(2, 10);
        resolve(key);
      } else {
        reject("❌ Username salah!");
      }
    }, 1000);
  });
}
