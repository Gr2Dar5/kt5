let successPromise =Promise.resolve(1);
successPromise
.then((res) => res + 1)
.then((res) => res * 10)
.then((res) => console.log (res))


