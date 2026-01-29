const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/Restaurant')
    .then(() => {
        console.log('Connected to MongoDB');
    })

    .catch((error) => {
        console.log('Error connecting to MongoDB:', error);
    });
const resttaurantSchema = new mongoose.Schema({
    name: String,
    borough: String,
    cuisine: String,
    address: {
        street: String,
        zipcode: String,
    },
    grades: [
        {
            grade: String,
            score: Number,
        },
    ],
});
const Restaurant = mongoose.model('Restaurant', resttaurantSchema);

// 1. restaurants kolleksiyasidagi barcha hujjatlarni ko‘rsatish uchun MongoDB so‘rovi yozing
Restaurant.find()
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 2. restaurant kolleksiyasidagi barcha hujjatlar uchun restaurant_id, name, borough va cuisine maydonlarini ko‘rsatadigan MongoDB so‘rovi yozing.
    Restaurant.find({}, { restaurant_id: 1, name: 1, borough: 1, cuisine: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 3. restaurant kolleksiyasidagi barcha hujjatlar uchun restaurant_id, name, borough va cuisine maydonlarini ko‘rsating, lekin _id maydonini chiqarib tashlang.
    Restaurant.find({}, { restaurant_id: 1, name: 1, borough: 1, cuisine: 1, _id: 0 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 4. restaurant kolleksiyasidagi barcha hujjatlar uchun restaurant_id, name, borough va zip code maydonlarini ko‘rsating, lekin _id maydonini chiqarib tashlang.
    Restaurant.find({}, { restaurant_id: 1, name: 1, borough: 1, 'address.zipcode': 1, _id: 0 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 5. Bronx hududida joylashgan barcha restoranlarni ko‘rsatish uchun MongoDB so‘rovi yozing.
    Restaurant.find({ borough: 'Bronx' })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 6. Bronx hududida joylashgan birinchi 5 ta restoranni ko‘rsating.
    Restaurant.find({ borough: 'Bronx' }).limit(5)
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 7. Bronx hududidagi dastlabki 5 ta restoran tashlab yuborilgandan keyingi 5 ta restoranni ko‘rsating.
    Restaurant.find({ borough: 'Bronx' }).skip(5).limit(5)
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 8. Bahosi (score) 90 dan katta bo‘lgan restoranlarni topish uchun MongoDB so‘rovi yozing.
    Restaurant.find({ 'grades.score': { $gt: 90 } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 9. Bahosi 80 dan katta va 100 dan kichik bo‘lgan restoranlarni topish uchun MongoDB so‘rovi yozing.
    Restaurant.find({ 'grades.score': { $gt: 80, $lt: 100 } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 10. Latitude (kenglik) qiymati -95.754168 dan kichik bo‘lgan joyda joylashgan restoranlarni toping.
    Restaurant.find({ 'address.coord.0': { $lt: -95.754168 } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 11. American oshxonasini tayyorlamaydigan, bahosi 70 dan katta va latitude qiymati -65.754168 dan kichik bo‘lgan restoranlarni toping.
    Restaurant.find({ cuisine: { $ne: 'American ' }, 'grades.score': { $gt: 70 }, 'address.coord.0': { $lt: -65.754168 } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 12. American oshxonasini tayyorlamaydigan, bahosi 70 dan katta va longitude qiymati -65.754168 dan kichik bo‘lgan restoranlarni toping.
//  Eslatma: Bu so‘rovni $and operatorisiz bajaring.
    Restaurant.find({ cuisine: { $ne: 'American ' }, 'grades.score': { $gt: 70 }, 'address.coord.0': { $lt: -65.754168 } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 13. American oshxonasini tayyorlamaydigan, bahosi “A” bo‘lgan va Brooklyn hududida joylashmagan restoranlarni toping. Natijani cuisine bo‘yicha kamayish tartibida chiqaring.
    Restaurant.find({ cuisine: { $ne: 'American ' }, 'grades.grade': 'A', borough: { $ne: 'Brooklyn' } })
    .sort({ cuisine: -1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 14. Nomi “Wil” harflari bilan boshlanadigan restoranlar uchun restaurant Id, name, borough va cuisine maydonlarini chiqaring.
    Restaurant.find({ name: { $regex: '^Wil' } }, { restaurant_id: 1, name: 1, borough: 1, cuisine: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 15. Nomi oxirgi uchta harfi “ces” bo‘lgan restoranlar uchun restaurant Id, name, borough va cuisine maydonlarini chiqaring.
    Restaurant.find({ name: { $regex: 'ces$' } }, { restaurant_id: 1, name: 1, borough: 1, cuisine: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 16. Nomi ichida biror joyida “Reg” harflari mavjud bo‘lgan restoranlar uchun restaurant Id, name, borough va cuisine maydonlarini chiqaring.
    Restaurant.find({ name: { $regex: 'Reg' } }, { restaurant_id: 1, name: 1, borough: 1, cuisine: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 17. Bronx hududida joylashgan va American yoki Chinese taomlarini tayyorlaydigan restoranlarni toping.
    Restaurant.find({ borough: 'Bronx', cuisine: { $in: ['American', 'Chinese'] } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 18. Staten Island yoki Queens yoki Bronx yoki Brooklyn hududlarida joylashgan restoranlar uchun restaurant Id, name, borough va cuisine maydonlarini chiqaring.
    Restaurant.find({ borough: { $in: ['Staten Island', 'Queens', 'Bronx', 'Brooklyn'] } }, { restaurant_id: 1, name: 1, borough: 1, cuisine: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 19. Staten Island, Queens, Bronx yoki Brooklyn hududlariga tegishli bo‘lmagan restoranlar uchun restaurant Id, name, borough va cuisine maydonlarini chiqaring.
    Restaurant.find({ borough: { $nin: ['Staten Island', 'Queens', 'Bronx', 'Brooklyn'] } }, { restaurant_id: 1, name: 1, borough: 1, cuisine: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 20. Bahosi 10 dan oshmaydigan restoranlar uchun restaurant Id, name, borough va cuisine maydonlarini chiqaring.
    Restaurant.find({ 'grades.score': { $lt: 10 } }, { restaurant_id: 1, name: 1, borough: 1, cuisine: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 21. American va Chinese taomlaridan tashqari taom tayyorlaydigan yoki nomi “Wil” harfi bilan boshlanadigan restoranlar uchun restaurant Id, name, borough va cuisine maydonlarini chiqaring.
    Restaurant.find({ $or: [ { cuisine: { $nin: ['American', 'Chinese'] } }, { name: { $regex: '^Wil' } } ] }, { restaurant_id: 1, name: 1, borough: 1, cuisine: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 22. Ko‘p tekshiruv sanalari orasida ISODate("2014-08-11T00:00:00Z") sanasida bahosi “A” va bali 11 bo‘lgan restoranlar uchun restaurant Id, name va grades maydonlarini chiqaring.
    Restaurant.find({ 'grades.date': ISODate("2014-08-11T00:00:00Z"), 'grades.grade': 'A', 'grades.score': 11 }, { restaurant_id: 1, name: 1, 'grades': 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 23. grades massivining 2-elementida bahosi “A”, bali 9 va sanasi ISODate("2014-08-11T00:00:00Z") bo‘lgan restoranlar uchun restaurant Id, name va grades maydonlarini chiqaring.
    Restaurant.find({ 'grades.2.grade': 'A', 'grades.2.score': 9, 'grades.2.date': ISODate("2014-08-11T00:00:00Z") }, { restaurant_id: 1, name: 1, 'grades': 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 24. coord massivining 2-elementi 42 dan katta va 52 gacha bo‘lgan restoranlar uchun restaurant Id, name, address va geografik joylashuvni chiqaring.
    Restaurant.find({ 'address.coord.1': { $gt: 42, $lt: 52 } }, { restaurant_id: 1, name: 1, address: 1, 'address.coord': 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 25. Restoran nomlarini o‘sish tartibida (ascending) barcha ustunlar bilan saralang.
    Restaurant.find().sort({ name: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 26. Restoran nomlarini kamayish tartibida (descending) barcha ustunlar bilan saralang.
    Restaurant.find().sort({ name: -1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 27. Cuisine nomini o‘sish tartibida, xuddi shu cuisine uchun boroughni kamayish tartibida saralang.
    Restaurant.find().sort({ cuisine: 1, borough: -1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 28. Barcha manzillarda street maydoni mavjud yoki yo‘qligini tekshiradigan MongoDB so‘rovi yozing.
    Restaurant.find({ 'address.street': { $exists: true } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 29. coord maydoni Double turida bo‘lgan barcha hujjatlarni tanlab oladigan MongoDB so‘rovi yozing.
    Restaurant.find({ 'address.coord': { $type: 'double' } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 30. Score ni 7 ga bo‘lganda qoldiq 0 bo‘ladigan restoranlar uchun restaurant Id, name va grades maydonlarini chiqaring.
    Restaurant.find({ 'grades.score': { $mod: [7, 0] } }, { restaurant_id: 1, name: 1, grades: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 31. Nomi ichida “mon” harflari mavjud bo‘lgan restoranlar uchun name, borough, longitude, latitude va cuisine maydonlarini chiqaring.
    Restaurant.find({ name: { $regex: 'mon' } }, { name: 1, borough: 1, 'address.coord': 1, cuisine: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 32. Nomi “Mad” harflari bilan boshlanadigan restoranlar uchun name, borough, longitude, latitude va cuisine maydonlarini chiqaring.
    Restaurant.find({ name: { $regex: '^Mad' } }, { name: 1, borough: 1, 'address.coord': 1, cuisine: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 33. Kamida bitta bahosi 5 dan kichik bo‘lgan grade ga ega restoranlarni toping.
    Restaurant.find({ 'grades.score': { $lt: 5 } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 34. Kamida bitta bahosi 5 dan kichik bo‘lgan grade ga ega va Manhattan hududida joylashgan restoranlarni toping.
    Restaurant.find({ 'grades.score': { $lt: 5 }, borough: 'Manhattan' })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 35. Kamida bitta bahosi 5 dan kichik bo‘lgan grade ga ega va Manhattan yoki Brooklyn hududida joylashgan restoranlarni toping.
    Restaurant.find({ 'grades.score': { $lt: 5 }, borough: { $in: ['Manhattan', 'Brooklyn'] } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 36. Kamida bitta bahosi 5 dan kichik bo‘lgan grade ga ega, Manhattan yoki Brooklyn hududida joylashgan va American oshxonasiga tegishli bo‘lmagan restoranlarni toping.
    Restaurant.find({ 'grades.score': { $lt: 5 }, borough: { $in: ['Manhattan', 'Brooklyn'] }, cuisine: { $ne: 'American ' } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 37. Kamida bitta bahosi 5 dan kichik bo‘lgan grade ga ega, Manhattan yoki Brooklyn hududida joylashgan va American yoki Chinese oshxonasiga tegishli bo‘lmagan restoranlarni toping.
    Restaurant.find({ 'grades.score': { $lt: 5 }, borough: { $in: ['Manhattan', 'Brooklyn'] }, cuisine: { $nin: ['American ', 'Chinese'] } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 38. Bahosi 2 bo‘lgan bitta grade va bahosi 6 bo‘lgan yana bitta grade ga ega restoranlarni toping.
    Restaurant.find({ 'grades': { $elemMatch: { grade: 'B', score: 6 } }, 'grades': { $elemMatch: { grade: 'A', score: 2 } } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 39. Bahosi 2 va 6 bo‘lgan grade larga ega hamda Manhattan hududida joylashgan restoranlarni toping.
    Restaurant.find({ 'grades': { $elemMatch: { grade: 'B', score: 6 } }, 'grades': { $elemMatch: { grade: 'A', score: 2 } }, borough: 'Manhattan' })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 40. Bahosi 2 va 6 bo‘lgan grade larga ega hamda Manhattan yoki Brooklyn hududida joylashgan restoranlarni toping.
    Restaurant.find({ 'grades': { $elemMatch: { grade: 'B', score: 6 } }, 'grades': { $elemMatch: { grade: 'A', score: 2 } }, borough: { $in: ['Manhattan', 'Brooklyn'] } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 41. Bahosi 2 va 6 bo‘lgan grade larga ega, Manhattan yoki Brooklyn hududida joylashgan va American oshxonasiga tegishli bo‘lmagan restoranlarni toping.
    Restaurant.find({ 'grades': { $elemMatch: { grade: 'B', score: 6 } }, 'grades': { $elemMatch: { grade: 'A', score: 2 } }, borough: { $in: ['Manhattan', 'Brooklyn'] }, cuisine: { $ne: 'American ' } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 42. Bahosi 2 va 6 bo‘lgan grade larga ega, Manhattan yoki Brooklyn hududida joylashgan va American yoki Chinese oshxonasiga tegishli bo‘lmagan restoranlarni toping.
    Restaurant.find({ 'grades': { $elemMatch: { grade: 'B', score: 6 } }, 'grades': { $elemMatch: { grade: 'A', score: 2 } }, borough: { $in: ['Manhattan', 'Brooklyn'] }, cuisine: { $nin: ['American ', 'Chinese'] } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 43. Bahosi 2 yoki 6 bo‘lgan grade ga ega restoranlarni toping.
    Restaurant.find({ 'grades.score': { $in: [2, 6] } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 44. Bahosi 2 yoki 6 bo‘lgan grade ga ega va Manhattan hududida joylashgan restoranlarni toping.
    Restaurant.find({ 'grades.score': { $in: [2, 6] }, borough: 'Manhattan' })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 45. Bahosi 2 yoki 6 bo‘lgan grade ga ega va Manhattan yoki Brooklyn hududida joylashgan restoranlarni toping.
    Restaurant.find({ 'grades.score': { $in: [2, 6] }, borough: { $in: ['Manhattan', 'Brooklyn'] } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 46. Bahosi 2 yoki 6 bo‘lgan grade ga ega, Manhattan yoki Brooklyn hududida joylashgan va American oshxonasiga tegishli bo‘lmagan restoranlarni toping.
    Restaurant.find({ 'grades.score': { $in: [2, 6] }, borough: { $in: ['Manhattan', 'Brooklyn'] }, cuisine: { $ne: 'American ' } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 47. Bahosi 2 yoki 6 bo‘lgan grade ga ega, Manhattan yoki Brooklyn hududida joylashgan va American yoki Chinese oshxonasiga tegishli bo‘lmagan restoranlarni toping.
    Restaurant.find({ 'grades.score': { $in: [2, 6] }, borough: { $in: ['Manhattan', 'Brooklyn'] }, cuisine: { $nin: ['American ', 'Chinese'] } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 48. Barcha grade larining bahosi 5 dan katta bo‘lgan restoranlarni toping.
    Restaurant.find({ 'grades.score': { $gt: 5 } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 49. Barcha grade larining bahosi 5 dan katta bo‘lgan va Manhattan hududida joylashgan restoranlarni toping.
    Restaurant.find({ 'grades.score': { $gt: 5 }, borough: 'Manhattan' })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 50. Barcha grade larining bahosi 5 dan katta bo‘lgan va Manhattan yoki Brooklyn hududida joylashgan restoranlarni toping.
    Restaurant.find({ 'grades.score': { $gt: 5 }, borough: { $in: ['Manhattan', 'Brooklyn'] } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 51. Har bir restoran uchun o‘rtacha bahoni toping.
    Restaurant.aggregate([
        { $unwind: '$grades' },
        { $group: { _id: '$_id', averageScore: { $avg: '$grades.score' } } }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 52. Har bir restoran uchun eng yuqori bahoni toping.
    Restaurant.aggregate([
        { $unwind: '$grades' },
        { $group: { _id: '$_id', maxScore: { $max: '$grades.score' } } }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 53. Har bir restoran uchun eng past bahoni toping.
    Restaurant.aggregate([
        { $unwind: '$grades' },
        { $group: { _id: '$_id', minScore: { $min: '$grades.score' } } }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 54. Har bir borough bo‘yicha restoranlar sonini toping.
    Restaurant.aggregate([
        { $group: { _id: '$borough', count: { $sum: 1 } } }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 55. Har bir cuisine bo‘yicha restoranlar sonini toping.
    Restaurant.aggregate([
        { $group: { _id: '$cuisine', count: { $sum: 1 } } }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 56. Har bir cuisine va borough bo‘yicha restoranlar sonini toping.
    Restaurant.aggregate([
        { $group: { _id: { cuisine: '$cuisine', borough: '$borough' }, count: { $sum: 1 } } }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 57. Har bir cuisine bo‘yicha “A” baho olgan restoranlar sonini toping.
    Restaurant.aggregate([
        { $unwind: '$grades' },
        { $match: { 'grades.grade': 'A' } },
        { $group: { _id: '$cuisine', count: { $sum: 1 } } }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 58. Har bir borough bo‘yicha “A” baho olgan restoranlar sonini toping.
    Restaurant.aggregate([
        { $unwind: '$grades' },
        { $match: { 'grades.grade': 'A' } },
        { $group: { _id: '$borough', count: { $sum: 1 } } }
    ])  
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 59. Har bir cuisine va borough bo‘yicha “A” baho olgan restoranlar sonini toping.
    Restaurant.aggregate([
        { $unwind: '$grades' },
        { $match: { 'grades.grade': 'A' } },
        { $group: { _id: { cuisine: '$cuisine', borough: '$borough' }, count: { $sum: 1 } } }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 60. Yilning har bir oyida baholangan restoranlar sonini toping.
    Restaurant.aggregate([
        { $unwind: '$grades' },
        { $group: { _id: { $month: '$grades.date' }, count: { $sum: 1 } } }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 61. Har bir cuisine bo‘yicha o‘rtacha bahoni toping.
    Restaurant.aggregate([
        { $unwind: '$grades' },
        { $group: { _id: '$cuisine', averageScore: { $avg: '$grades.score' } } }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 62. Har bir cuisine bo‘yicha eng yuqori bahoni toping.
    Restaurant.aggregate([
        { $unwind: '$grades' },
        { $group: { _id: '$cuisine', maxScore: { $max: '$grades.score' } } }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 63. Har bir cuisine bo‘yicha eng past bahoni toping.
    Restaurant.aggregate([
        { $unwind: '$grades' }, 
        { $group: { _id: '$cuisine', minScore: { $min: '$grades.score' } } }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 64. Har bir borough bo‘yicha o‘rtacha bahoni toping.
    Restaurant.aggregate([
        { $unwind: '$grades' },
        { $group: { _id: '$borough', averageScore: { $avg: '$grades.score' } } }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 65. Har bir borough bo‘yicha eng yuqori bahoni toping.
    Restaurant.aggregate([
        { $unwind: '$grades' },
        { $group: { _id: '$borough', maxScore: { $max: '$grades.score' } } }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 66. Har bir borough bo‘yicha eng past bahoni toping.
    Restaurant.aggregate([
        { $unwind: '$grades' },
        { $group: { _id: '$borough', minScore: { $min: '$grades.score' } } }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 67. Ma’lum bir sanada “A” baho olgan restoranlarning nomi va manzilini toping.
    const specificDate = new Date();
    Restaurant.find({ 'grades': { $elemMatch: { date: specificDate, grade: 'A' } } }, { name: 1, address: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 68. Ma’lum bir sanada “B” yoki “C” baho olgan restoranlarning nomi va manzilini toping.
    Restaurant.find({ 'grades': { $elemMatch: { date: specificDate, grade: { $in: ['B', 'C'] } } } }, { name: 1, address: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 69. Kamida bitta “A” va bitta “B” bahoga ega restoranlarning nomi va manzilini toping.
    Restaurant.find({ 'grades': { $all: [ { $elemMatch: { grade: 'A' } }, { $elemMatch: { grade: 'B' } } ] } }, { name: 1, address: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 70. Kamida bitta “A” bahoga ega va umuman “B” bahosi bo‘lmagan restoranlarning nomi va manzilini toping.
    Restaurant.find({ 'grades': { $elemMatch: { grade: 'A' } }, 'grades.grade': { $ne: 'B' } }, { name: 1, address: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 71. Kamida bitta “A” bahoga ega va umuman “C” bahosi bo‘lmagan restoranlarning nomi, manzili va grade larini toping.
    Restaurant.find({ 'grades': { $elemMatch: { grade: 'A' } }, 'grades.grade': { $ne: 'C' } }, { name: 1, address: 1, grades: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 72. Kamida bitta “A” bahoga ega, “B” va “C” baholari umuman bo‘lmagan restoranlarning nomi, manzili va grade larini toping.
    Restaurant.find({ 'grades': { $elemMatch: { grade: 'A' } }, 'grades.grade': { $nin: ['B', 'C'] } }, { name: 1, address: 1, grades: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 73. Nomi ichida “coffee” so‘zi mavjud bo‘lgan restoranlarning nomi va manzilini toping.
    Restaurant.find({ name: { $regex: 'coffee', $options: 'i' } }, { name: 1, address: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 74. Zipcode i “10” bilan boshlanadigan restoranlarning nomi va manzilini toping.
    Restaurant.find({ 'address.zipcode': { $regex: '^10' } }, { name: 1, address: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 75. Cuisine nomi “B” harfi bilan boshlanadigan restoranlarning nomi va manzilini toping.
    Restaurant.find({ cuisine: { $regex: '^B', $options: 'i' } }, { name: 1, address: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 76. Cuisine nomi “y” harfi bilan tugaydigan restoranlarning nomi, manzili va cuisine turini toping.
    Restaurant.find({ cuisine: { $regex: 'y$', $options: 'i' } }, { name: 1, address: 1, cuisine: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 77. Cuisine nomida “Pizza” so‘zi mavjud bo‘lgan restoranlarning nomi, manzili va cuisine turini toping.
    Restaurant.find({ cuisine: { $regex: 'Pizza', $options: 'i' } }, { name: 1, address: 1, cuisine: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 78. Eng yuqori o‘rtacha bahoga ega restoranlarni toping.
    Restaurant.aggregate([
        { $unwind: '$grades' },
        { $group: { _id: '$_id', averageScore: { $avg: '$grades.score' } } },
        { $sort: { averageScore: -1 } },
        { $limit: 5 }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 79. Eng ko‘p “A” bahoga ega bo‘lgan restoranlarni toping.
    Restaurant.aggregate([
        { $unwind: '$grades' },
        { $match: { 'grades.grade': 'A' } },
        { $group: { _id: '$_id', aCount: { $sum: 1 } } },
        { $sort: { aCount: -1 } },
        { $limit: 5 }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 80. “C” bahoni olish ehtimoli eng yuqori bo‘lgan cuisine turini toping.
    Restaurant.aggregate([
        { $unwind: '$grades' },
        { $group: { _id: '$cuisine', totalGrades: { $sum: 1 }, cGrades: { $sum: { $cond: [ { $eq: ['$grades.grade', 'C'] }, 1, 0 ] } } } },
        { $project: { cGradeProbability: { $divide: ['$cGrades', '$totalGrades'] } } },
        { $sort: { cGradeProbability: -1 } },
        { $limit: 1 }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 81. “Turkish” oshxonasi uchun eng yuqori o‘rtacha bahoga ega restoranlarni toping.
    Restaurant.aggregate([
        { $match: { cuisine: 'Turkish' } },
        { $unwind: '$grades' },
        { $group: { _id: '$_id', averageScore: { $avg: '$grades.score' } } },
        { $sort: { averageScore: -1 } },
        { $limit: 5 }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 82. Umumiy bahosi eng yuqori bo‘lgan restoranlarni toping.
    Restaurant.aggregate([
        { $unwind: '$grades' },
        { $group: { _id: '$_id', totalScore: { $sum: '$grades.score' } } },
        { $sort: { totalScore: -1 } },
        { $limit: 5 }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err)); 

    // 83. Brooklyn hududidagi barcha Chinese restoranlarni toping.
    Restaurant.find({ borough: 'Brooklyn', cuisine: 'Chinese' })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 84. Eng so‘nggi baholash sanasiga ega bo‘lgan restoranni toping.
    Restaurant.find().sort({ 'grades.date': -1 }).limit(1)
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 85. Har bir cuisine turi bo‘yicha o‘rtacha bahosi eng yuqori bo‘lgan top 5 ta restoranni va ularning o‘rtacha baholarini toping.
    Restaurant.aggregate([
        { $unwind: '$grades' },
        { $group: { _id: '$cuisine', averageScore: { $avg: '$grades.score' } } },
        { $sort: { averageScore: -1 } },
        { $limit: 5 }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 86. Har bir borough bo‘yicha eng ko‘p “A” bahoga ega bo‘lgan top 5 ta restoranni toping.
    Restaurant.aggregate([
        { $unwind: '$grades' },
        { $match: { 'grades.grade': 'A' } },
        { $group: { _id: '$borough', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 5 }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 87. “A” bahoga ega va bahosi 90 dan katta yoki teng bo‘lgan restoranlar soni eng ko‘p bo‘lgan boroughni toping.
    Restaurant.aggregate([
        { $unwind: '$grades' },
        { $match: { 'grades.grade': 'A', 'grades.score': { $gte: 90 } } },
        { $group: { _id: '$borough', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 1 }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));
    



    // listingsAndReviews collection
    // 1. Find the price per night of the first record in the listingsAndReviews collection.
    ListingsAndReviews.findOne({}, { price: 1, _id: 0 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 2. Retrieve the cleaning fee of the first record in the listingsAndReviews collection
    ListingsAndReviews.findOne({}, { 'fees.cleaning_fee': 1, _id: 0 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 3. Find the host_name, host_location, host_about of the first record in the listingsAndReviews collection
    ListingsAndReviews.findOne({}, { host_name: 1, host_location: 1, host_about: 1, _id: 0 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 4. Retrieve the number of bedrooms in the first record in the listingsAndReviews collection.
    ListingsAndReviews.findOne({}, { bedrooms: 1, _id: 0 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 5. Retrieve the number of guests are included in the first record in the listingsAndReviews collection.
    ListingsAndReviews.findOne({}, { 'accommodates': 1, _id: 0 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 6. Write a MongoDB query to check whether the host have a profile picture in the first record in the listingsAndReviews collection.
    ListingsAndReviews.findOne({}, { 'host.has_profile_pic': 1, _id: 0 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 7. Write a MongoDB query to check whether the host's identity have been verified in the first record in the listingsAndReviews collection.
    ListingsAndReviews.findOne({}, { 'host.identity_verified': 1, _id: 0 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 8. Write a MongoDB query to find how many listings does the host have in the first records in the listingsAndReviews collection.
    ListingsAndReviews.findOne({}, { 'host.listings_count': 1, _id: 0 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 9. Write a MongoDB query to find the street address of the first record in the listingsAndReviews collection.
    ListingsAndReviews.findOne({}, { 'address.street': 1, _id: 0 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 10. Find all the listings in the listingsAndReviews collection where the property_type field is set to "House".
    ListingsAndReviews.find({ property_type: 'House' })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 11. Find all the listings in the listingsAndReviews collection with listing_url, name, host_name, host_location, reviewer_name and price that have a nightly price greater than $500.
    ListingsAndReviews.find({ price: { $gt: 500 } }, { listing_url: 1, name: 1, host_name: 1, host_location: 1, reviewer_name: 1, price: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 12. Find all the listings in the listingsAndReviews collection that are located in Brazil and have a review score rating of at least 9. Return name, address, and review_scores_rating.
    ListingsAndReviews.find({ 'address.country': 'Brazil', 'review_scores.review_scores_rating': { $gte: 9 } }, { name: 1, address: 1, review_scores_rating: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 13. Find all the listings with name, address, reviewer_name, and review_scores_rating in the listingsAndReviews collection that have a "hot tub" amenity and are located in the United States.
    ListingsAndReviews.find({ amenities: { $regex: 'hot tub', $options: 'i' }, 'address.country': 'United States' }, { name: 1, address: 1, reviewer_name: 1, review_scores_rating: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 14. Find all the listings with name, amenities and price in the listingsAndReviews collection that have a "pool" amenity and a nightly price between $200 and $400.
    ListingsAndReviews.find({ amenities: { $regex: 'pool', $options: 'i' }, price: { $gte: 200, $lte: 400 } }, { name: 1, amenities: 1, price: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 15. Find all the listings with name, amenities and address in the listingsAndReviews collection that have a "Washer" amenity and are located in either Canada or Mexico.
    ListingsAndReviews.find({ amenities: { $regex: 'Washer', $options: 'i' }, 'address.country': { $in: ['Canada', 'Mexico'] } }, { name: 1, amenities: 1, address: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 16. Find the top 10 most reviewed listings with listing_url, name, country, review_scoresin the listingsAndReviews collection.
    ListingsAndReviews.find({}, { listing_url: 1, name: 1, 'address.country': 1, review_scores: 1 }).sort({ number_of_reviews: -1 }).limit(10)
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 17. Find all the listings with listing_url, name, address and review_scores in the listingsAndReviews collection that have a "fireplace" amenity and a review score rating of at least 8
    ListingsAndReviews.find({ amenities: { $regex: 'fireplace', $options: 'i' }, 'review_scores.review_scores_rating': { $gte: 8 } }, { listing_url: 1, name: 1, address: 1, review_scores: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 18. Find all the listings with listing_url, name, address and amenities, review scores in the listingsAndReviews collection that have a "washer" amenity and are located in either Italy or Spain.
    ListingsAndReviews.find({ amenities: { $regex: 'washer', $options: 'i' }, 'address.country': { $in: ['Italy', 'Spain'] } }, { listing_url: 1, name: 1, address: 1, amenities: 1, review_scores: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 19. Find the listings with listing_url, name, address and amenities, price, review scores in the listingsAndReviews collection that have the highest nightly prices.
    ListingsAndReviews.find({}, { listing_url: 1, name: 1, address: 1, amenities: 1, price: 1, review_scores: 1 }).sort({ price: -1 }).limit(5)
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 20. Find the listings with listing_url, name, address and amenities,price,review scores in the listingsAndReviews collection that have the lowest nightly prices.
    ListingsAndReviews.find({}, { listing_url: 1, name: 1, address: 1, amenities: 1, price: 1, review_scores: 1 }).sort({ price: 1 }).limit(5)
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 21. Retrieve all documents with name, address, reviewer_name, review_scores_ratingin the listingsAndReviewscollection that have a number_of_reviews field is equal to 0.
    ListingsAndReviews.find({ number_of_reviews: 0 }, { name: 1, address: 1, reviewer_name: 1, review_scores_rating: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 22. Retrieve all documents with name, address, host, reviewer_name, review_scores_ratingin the listingsAndReviews collection where the host_is_superhost field is equal to true.
    ListingsAndReviews.find({ 'host.is_superhost': true }, { name: 1, address: 1, host: 1, reviewer_name: 1, review_scores_rating: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 23. Retrieve all documents with name, address, host, reviewer_name, review_scores_ratingin the listingsAndReviews collection where the coordinates field is not null.
    ListingsAndReviews.find({ 'address.location.coordinates': { $ne: null } }, { name: 1, address: 1, host: 1, reviewer_name: 1, review_scores_rating: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 24. Retrieve all documents with name, address, host, bed_type, bed, review_scores_ratingfrom the listingsAndReviewscollection where the beds field is greater than or equal to 2.
    ListingsAndReviews.find({ beds: { $gte: 2 } }, { name: 1, address: 1, host: 1, bed_type: 1, bed: 1, review_scores_rating: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 25. Find all listings with name, address, host in the listingsAndReviews collection that have a host with a host_name containing the word "Livia".
    ListingsAndReviews.find({ host_name: { $regex: 'Livia', $options: 'i' } }, { name: 1, address: 1, host: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 26. Find all listings with name, address, host in the listingsAndReviews collection that have a host with a host_location of "Brazil"
    ListingsAndReviews.find({ 'host.location': 'Brazil' }, { name: 1, address: 1, host: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 27. Retrieve all documents with name, address, host, availability in the listingsAndReviews collection where the availability_365 field is greater than 300.
    ListingsAndReviews.find({ availability_365: { $gt: 300 } }, { name: 1, address: 1, host: 1, availability: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 28. Retrieve all documents with listing_url, name, bedrooms, pricein the listingsAndReviews collectionwhere the bedrooms field is equal to 1.
    ListingsAndReviews.find({ bedrooms: 1 }, { listing_url: 1, name: 1, bedrooms: 1, price: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 29. Retrieve all documents with listing_url, name, bedrooms, cleaning_fee, and price in the listingsAndReviews collectionwhere the cleaning_fee field is not null
    ListingsAndReviews.find({ 'fees.cleaning_fee': { $ne: null } }, { listing_url: 1, name: 1, bedrooms: 1, cleaning_fee: 1, price: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 30. Retrieve all documents with listing_url, name, bedrooms, pricein the listingsAndReviews collection where the price field is between 600 and 900.
    ListingsAndReviews.find({ price: { $gte: 600, $lte: 900 } }, { listing_url: 1, name: 1, bedrooms: 1, price: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 31. Retrieve all documents with listing_url, name, host, price in the listingsAndReviews collection where the host_verifications array contains "email"
    ListingsAndReviews.find({ 'host.verifications': 'email' }, { listing_url: 1, name: 1, host: 1, price: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 32. Retrieve all documents with listing_url, name, amenity, host in the listingsAndReviews collection where the amenities array contains both "TV" and "Wifi".
    ListingsAndReviews.find({ amenities: { $all: [ { $regex: 'TV', $options: 'i' }, { $regex: 'Wifi', $options: 'i' } ] } }, { listing_url: 1, name: 1, amenities: 1, host: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 33. Find all listings with listing_url, name, amenities, host in the listingsAndReviewscollection that have a host with a Jumio verification and a about section.
    ListingsAndReviews.find({ 'host.verifications': 'jumio', 'host.about': { $ne: null } }, { listing_url: 1, name: 1, amenities: 1, host: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 34. Retrieve all documents with listing_url, name, host, price in the listingsAndReviews collection where the host_total_listings_count field is greater than 1.
    ListingsAndReviews.find({ 'host.listings_count': { $gt: 1 } }, { listing_url: 1, name: 1, host: 1, price: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 35. Retrieve all documents with listing_url, name, property_type, bed, price in the listingsAndReviewscollectionwhere the property_type field is equal to "Apartment" and the beds field is greater than or equal to 2.
    ListingsAndReviews.find({ property_type: 'Apartment', beds: { $gte: 2 } }, { listing_url: 1, name: 1, property_type: 1, bed: 1, price: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 36. Find all listings with listing_url, name, property_type, bed, bathrooms, price in the listingsAndReviews collection that have a minimum of 2 bathrooms.
    ListingsAndReviews.find({ bathrooms: { $gte: 2 } }, { listing_url: 1, name: 1, property_type: 1, bed: 1, bathrooms: 1, price: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 37. Find all listings with listing_url, name, property_type, bed, price, guests_included in the listingsAndReviews collection that have a maximum of 5 guests included in the price.
    ListingsAndReviews.find({ accommodates: { $lte: 5 } }, { listing_url: 1, name: 1, property_type: 1, bed: 1, price: 1, guests_included: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 38. Find all listings with listing_url, name, property_type, bed, price, security_deposit in the listingsAndReviews collection that have a price greater than $500 and a security deposit of $1000 or more.
    ListingsAndReviews.find({ price: { $gt: 500 }, 'fees.security_deposit': { $gte: 1000 } }, { listing_url: 1, name: 1, property_type: 1, bed: 1, price: 1, security_deposit: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 39. Find all listings with listing_url, name, property_type, bed, price, cancellation_policy in the listingsAndReviews collection that have a cancellation policy of "flexible"
    ListingsAndReviews.find({ cancellation_policy: 'flexible' }, { listing_url: 1, name: 1, property_type: 1, bed: 1, price: 1, cancellation_policy: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 40. Find all listings with listing_url, name, property_type, bed_type, amenities, price in the listingsAndReviews collection that have a real bed as the bed type and a kitchen amenity.
    ListingsAndReviews.find({ bed_type: 'Real Bed', amenities: { $regex: 'kitchen', $options: 'i' } }, { listing_url: 1, name: 1, property_type: 1, bed_type: 1, amenities: 1, price: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 41. Find all listings with listing_url, name, address, amenities in the listingsAndReviews collection that have a 24-hour check-in amenity and are located in Brazil
    ListingsAndReviews.find({ amenities: { $regex: '24-hour check-in', $options: 'i' }, 'address.country': 'Brazil' }, { listing_url: 1, name: 1, address: 1, amenities: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 42. Find all listings with listing_url, name, address, reviews in the listingsAndReviews collection that have at least one review
    ListingsAndReviews.find({ number_of_reviews: { $gt: 0 } }, { listing_url: 1, name: 1, address: 1, reviews: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 43. Find the number of documents that have a blank medium picture url in the istingsAndReviews collection.
    ListingsAndReviews.countDocuments({ 'pictures.medium': '' })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 44. Find all listings with listing_url, name, address, availability_30 in the istingsAndReviews collection that have an availability of at least 30 days.
    ListingsAndReviews.find({ availability_30: { $gte: 30 } }, { listing_url: 1, name: 1, address: 1, availability_30: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 45. Find all listings with listing_url, name, address in the listingsAndReviews collection that have a suburb of "Lagoa".
    ListingsAndReviews.find({ 'address.suburb': 'Lagoa' }, { listing_url: 1, name: 1, address: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 46. Find all listings with listing_url, name, address, host in the listingsAndReviews collection that have a host who is a superhost and has at least 2 listings.
    ListingsAndReviews.find({ 'host.is_superhost': true, 'host.listings_count': { $gte: 2 } }, { listing_url: 1, name: 1, address: 1, host: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 47. Find all listings with listing_url, name, address, host in the listingsAndReviews collection that have a host who has a profile pic and has been identity verified.
    ListingsAndReviews.find({ 'host.has_profile_pic': true, 'host.identity_verified': true }, { listing_url: 1, name: 1, address: 1, host: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 48. Write a mongodb query to find the listing_url, name, address, host_verifications, and size of host_verification under the host subdocument in the listingsAndReviews collection.
    ListingsAndReviews.find({}, { listing_url: 1, name: 1, address: 1, 'host.verifications': 1 })
    .then(data => {
        const result = data.map(listing => ({
            listing_url: listing.listing_url,
            name: listing.name,
            address: listing.address,
            host_verifications: listing.host.verifications,
            verifications_count: listing.host.verifications.length
        }));
        console.log(result);
    })
    .catch(err => console.error(err));

    // 49. Find all listings with listing_url, name, address, host_verificationand size of host_verification array in the listingsAndReviews collection that have a host with at least 3 verifications.
    ListingsAndReviews.find({ 'host.verifications.2': { $exists: true } }, { listing_url: 1, name: 1, address: 1, 'host.verifications': 1 })
    .then(data => {
        const result = data.map(listing => ({
            listing_url: listing.listing_url,
            name: listing.name,
            address: listing.address,
            host_verifications: listing.host.verifications,
            verifications_count: listing.host.verifications.length
        }));
        console.log(result);
    })
    .catch(err => console.error(err));

    // 50. Find all listings with listing_url, name, address, host_picture_url in the listingsAndReviews collection that have a host with a picture url.
    ListingsAndReviews.find({ 'host.picture_url': { $ne: null } }, { listing_url: 1, name: 1, address: 1, 'host.picture_url': 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));



    // Movies collection
    // 1. Find all movies with full information from the 'movies' collection that released in the year 1893.
    Movies.find({ year: 1893 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 2. Find all movies with full information from the 'movies' collection that have a runtime greater than 120 minutes.
    Movies.find({ runtime: { $gt: 120 } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 3. Find all movies with full information from the 'movies' collection that have "Short" genre.
    Movies.find({ genres: 'Short' })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 4. Retrieve all movies from the 'movies' collection that were directed by "William K.L. Dickson" and include complete information for each movie.
    Movies.find({ directors: 'William K.L. Dickson' })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 5. Retrieve all movies from the 'movies' collection that were released in the USA and include complete information for each movie
    Movies.find({ countries: 'USA' })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 6. Retrieve all movies from the 'movies' collection that have complete information and are rated as "UNRATED".
    Movies.find({ rated: 'UNRATED' })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 7. Retrieve all movies from the 'movies' collection that have complete information and have received more than 1000 votes on IMDb
    Movies.find({ 'imdb.votes': { $gt: 1000 } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 8. Retrieve all movies from the 'movies' collection that have complete information and have an IMDb rating higher than 7.
    Movies.find({ 'imdb.rating': { $gt: 7 } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 9. Retrieve all movies from the 'movies' collection that have complete information and have a viewer rating higher than 4 on Tomatoes.
    Movies.find({ 'tomatoes.viewer.rating': { $gt: 4 } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 10. Retrieve all movies from the 'movies' collection that have received an award.
    Movies.find({ awards: { $regex: 'won', $options: 'i' } })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 11. Find all movies with title, languages, released, directors, writers, awards, year, genres, runtime, cast, countries from the 'movies' collection in MongoDB that have at least one nomination.
    Movies.find({ awards: { $regex: 'nominated', $options: 'i' } }, { title: 1, languages: 1, released: 1, directors: 1, writers: 1, awards: 1, year: 1, genres: 1, runtime: 1, cast: 1, countries: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 12. Find all movies with title, languages, released, directors, writers, awards, year, genres, runtime, cast, countries from the 'movies' collection in MongoDB with cast including "Charles Kayser".
    Movies.find({ cast: 'Charles Kayser' }, { title: 1, languages: 1, released: 1, directors: 1, writers: 1, awards: 1, year: 1, genres: 1, runtime: 1, cast: 1, countries: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 13. Retrieve all movies with title, languages, released, directors, writers, countries from the 'movies' collection in MongoDB that released on May 9, 1893.
    Movies.find({ released: new Date('1893-05-09') }, { title: 1, languages: 1, released: 1, directors: 1, writers: 1, countries: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 14. Retrieve all movies with title, languages, released, directors, writers, countries from the 'movies' collection in MongoDB that have a word "scene" in the title.
    Movies.find({ title: { $regex: 'scene', $options: 'i' } }, { title: 1, languages: 1, released: 1, directors: 1, writers: 1, countries: 1 })     
    .then(data => console.log(data))
    .catch(err => console.error(err));

    //  15. Find all movies with title, languages, released, directors, viewer, writers, countries from the 'movies' collection in MongoDB that have a viewer rating of at least 3 and less than 4 on Tomatoes.
    Movies.find({ 'tomatoes.viewer.rating': { $gte: 3, $lt: 4 } }, { title: 1, languages: 1, released: 1, directors: 1, 'tomatoes.viewer': 1, writers: 1, countries: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    //16. Retrieve all movies with title, languages, released, year, directors, writers, countries from the 'movies' collection in MongoDB that released before the year 1900
    Movies.find({ year: { $lt: 1900 } }, { title: 1, languages: 1, released: 1, year: 1, directors: 1, writers: 1, countries: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 17. Find all movies with title, languages, fullplot, released, directors, writers, countries from the 'movies' collection in MongoDB that have a fullplot containing the word "fire"
    Movies.find({ fullplot: { $regex: 'fire', $options: 'i' } }, { title: 1, languages: 1, fullplot: 1, released: 1, directors: 1, writers: 1, countries: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 18. Return all movies with title, languages, plot, released, directors, writers, and countries from the 'movies' collection in MongoDB where the word "beer" mentioned in the plot.
    Movies.find({ plot: { $regex: 'beer', $options: 'i' } }, { title: 1, languages: 1, plot: 1, released: 1, directors: 1, writers: 1, countries: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 19. Return all movies with title, languages, fullplot, released, directors, writers, and countries from the 'movies' collection in MongoDB where the word "metal" mentioned in the fullplot.
    Movies.find({ fullplot: { $regex: 'metal', $options: 'i' } }, { title: 1, languages: 1, fullplot: 1, released: 1, directors: 1, writers: 1, countries: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 20. Find all movies with title, languages, released, runtime, directors, writers, countries from the 'movies' collection in MongoDB that have a runtime between 60 and 90 minutes.
    Movies.find({ runtime: { $gte: 60, $lte: 90 } }, { title: 1, languages: 1, released: 1, runtime: 1, directors: 1, writers: 1, countries: 1 })
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 21. Find all movies with title, languages, released, runtime, directors, writers, countries, imdb from the 'movies' collection in MongoDB for the top 5 movies with the highest IMDb ratings.
    Movies.find({}, { title: 1, languages: 1, released: 1, runtime: 1, directors: 1, writers: 1, countries: 1, imdb: 1 })
    .sort({ 'imdb.rating': -1 })
    .limit(5)
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 22. Find all movies from the 'movies' collection in MongoDB with the average runtime of movies released in each country.
    Movies.aggregate([
        { $unwind: '$countries' },
        { $group: { _id: '$countries', averageRuntime: { $avg: '$runtime' } } },    
        { $sort: { averageRuntime: -1 } }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 23. Find from the 'movies' collection in MongoDB with the most common genre among the movies.
    Movies.aggregate([
        { $unwind: '$genres' },
        { $group: { _id: '$genres', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 1 }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 24. Find the movies released in the year with the highest average IMDb rating from the 'movies' collection in MongoDB.
    Movies.aggregate([
        { $group: { _id: '$year', averageRating: { $avg: '$imdb.rating' } } },
        { $sort: { averageRating: -1 } },
        { $limit: 1 }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 25. Find the top 10 directors with the most movies from the 'movies' collection in MongoDB.
    Movies.aggregate([
        { $unwind: '$directors' },
        { $group: { _id: '$directors', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));


    // 26. Write a query in MongoDB to find the average IMDb rating for movies with different ratings (e.g., 'PG', 'R', 'G') from the 'movies' collection.
    Movies.aggregate([
        { $group: { _id: '$rated', averageRating: { $avg: '$imdb.rating' } } },
        { $sort: { averageRating: -1 } }
    ])
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 27. Write a query in MongoDB to find the oldest movie with an award win from the 'movies' collection.
    Movies.find({ awards: { $regex: 'won', $options: 'i' } })
    .sort({ year: 1 })
    .limit(1)
    .then(data => console.log(data))
    .catch(err => console.error(err));

    // 28. Write a query in MongoDB to find the movie with the highest IMDb rating and viewer rating on Tomatoes from the 'movies' collection.
    Movies.find({})
    .sort({ 'imdb.rating': -1, 'tomatoes.viewer.rating': -1 })
    .limit(1)
    .then(data => console.log(data))
    .catch(err => console.error(err));
    