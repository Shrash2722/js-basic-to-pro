const promiseOne = new Promise(function (resolve, reject) {
  //Do an asysnc task
  //DB calls.cryptography, network

  setTimeout(() => {
    console.log("async task");
    resolve();
  }, 1000);
});

promiseOne.then(function (params) {
  console.log("resolved");
});

new Promise(function (resolve, reject) {
  setTimeout(() => {
    console.log("here another promise");
    resolve();
  }, 1000);
}).then(() => {
  console.log("after resolved");
});

new Promise(function (resolve, reject) {
  setTimeout(() => {
    resolve({ user: "Test User", email: "test.yopmail.com" });
  }, 1000);
}).then(function (user) {
  console.log(user);
});

new Promise(function (resolve, reject) {
  setTimeout(() => {
    let error = false;
    if (!error) {
      resolve({ username: "Test User", email: "test@yopmail.com" });
    } else {
      reject("ERROR:Something went wrong");
    }
  }, 1000);
})
  .then((user) => {
    console.log(user);
    return user.username;
  })
  .then((username) => console.log(username))
  .catch((error) => console.log(error))
  .finally(() => console.log("finally promise resolved or rejected"));

const anotherUSerPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    let error = true;
    if (!error) {
      resolve({ username: "Another User", email: "another@yopmail.com" });
    } else {
      reject("ERROR:Something went wrong with another user");
    }
  }, 1000);
});

async function anotherPromise() {
  try {
    const response = await anotherUSerPromise;
    console.log(response);
  } catch (error) {
    console.log(error);
  }
}

anotherPromise();

// async function getUsers() {
//   try {
//     const userData = await fetch(
//       "https://jsonplaceholder.typicode.com/posts/1",
//     );
//     const data = await userData.json();
//     console.log(data);
//   } catch (error) {
//     console.log("Error:", error);
//   }
// }

// getUsers();

fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then((userdata) => userdata.json())
  .then((data) => console.log(data))
  .catch((error) => console.log(error));
