//Сумма с задержкой (колбэк)
// function delayedAdd(a, b, delay, callback){
//     if(typeof callback !== 'function'){
//         throw new Error("Колбэк не является функцией")
//     }
//     setTimeout(()=>{
//         if(typeof a !== 'number' || typeof b!== 'number'){
//             callback(new Error("Введеные некорректные данные"))
//             return;
//         }
//         if(typeof delay !== 'number' || delay < 0){
//             callback(new Error("Введеные некорректное время"))
//             return;
//         }
//         return callback(null, a + b)
//     },delay)
// }


// delayedAdd(2, 3, 5000, (err, sum) => {
//   if (err) return console.error(err.message);
//   console.log('sum =', sum); // 5
// });


//Обработка ошибок в колбэках
// function readConfig(path, callback){
//     setTimeout(()=>{
//     if(typeof path !== 'string'){
//         callback(new Error("Не явяляется строкой"))
//         return;
//     }
//         callback(null,{path:path})
//     },2000)
// }

// readConfig('/etc/app.json', (err, cfg) => console.log(err ? err.message : cfg)); // {path: '/etc/app.json }
// readConfig(42, (err) => console.log(err)); // Error


//Промисифицированная сумма
// function addAsync(a, b, delay = 50) {
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             resolve(a + b)
//         },delay)
//     })
// }

// addAsync(2, 3).then(x => console.log(x)); // 5


//Функция wait
// function wait(delay) {
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             resolve();
//         },delay)
//     })
// }
// async function code() {
// 	await wait(1000);
// 	console.log('success') // Выведется через 1000 мс
// }
// code()


//Получить комментрай первого поста
// const delay = ms => new Promise(r => setTimeout(r, ms));

// const getUser = 
//         id => delay(20)
//         .then(() => ({ id, name: 'Alice' }));
// const getPosts = 
//     uid => delay(20)
//     .then(() => [{ id: 1, userId: uid }, { id: 2, userId: uid }]);
// const getFirstPostComments = 
//     pid => delay(20)
//     .then(() => [{ id: 11, postId: pid }]);

//     getUser(1)
//     .then(id => getPosts(id))
//     .then(uid => getFirstPostComments(uid[0].id))
//     .then(pid => console.log(pid))


//функция allSettled

// function allSettled(arr){
//     return Promise.all(arr.map((el)=>{
//         return Promise.resolve(el)
//         .then(value=>{
//             return {
//                 status: 'fulfilled',
//                 value: value
//             }
//         },
//             error => {
//                 return {
//                     status: 'rejected',
//                     reason: error
//                 }
//             })}))
// }

// allSettled([
//     new Promise((resolve,reject)=>resolve(1)),
//     new Promise((resolve,reject)=>reject(3)),
//     new Promise((resolve,reject)=>resolve(2)),
// ])
// .then(console.log)