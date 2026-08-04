import { RecipeModel } from './models';

export const MOCK_RECIPES: RecipeModel[] = [
  {
    id: 1,
    name: 'Spaghetti Carbonara',
    description: 'A classic Italian pasta dish.',
    imgUrl: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600',
    isFavorite: true,
    ingredients: [
      { name: 'Spaghetti', quantity: 200, unit: 'g' },
      { name: 'Guanciale', quantity: 100, unit: 'g' },
      { name: 'Egg Yolks', quantity: 4, unit: 'each' },
      { name: 'Pecorino Romano Cheese', quantity: 50, unit: 'g' },
      { name: 'Black Pepper', quantity: 1, unit: 'tsp' },
    ],
  },

  {
    id: 2,
    name: 'Caprese Salad',
    description: 'A simple and refreshing Italian salad.',
    imgUrl: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=600',
    isFavorite: false,
    ingredients: [
      { name: 'Tomatoes', quantity: 4, unit: 'each' },
      { name: 'Fresh Mozzarella', quantity: 200, unit: 'g' },
      { name: 'Fresh Basil', quantity: 1, unit: 'bunch' },
      { name: 'Extra Virgin Olive Oil', quantity: 2, unit: 'tbsp' },
    ],
  },
  {
    id: 3,
    name: 'Bánh Mì Việt Nam',
    description: 'Bánh mì giòn rụm kèm nhân thịt và rau thơm.',
    imgUrl: 'https://images.unsplash.com/photo-1509722747041-616f39b57569',
    isFavorite: true, // Đặt true nếu muốn món này có ngôi sao yêu thích
    ingredients: [
      { name: 'Bánh mì', quantity: 1, unit: 'ổ' },
      { name: 'Thịt xá xíu', quantity: 100, unit: 'g' },
      { name: 'Pâté', quantity: 30, unit: 'g' },
      { name: 'Rau dưa', quantity: 50, unit: 'g' }
    ],
  },
  {
    id: 4,
    name: 'Cơm Tấm Sườn Nướng',
    description: 'Đặc sản Sài Gòn với sườn nướng thấm vị, chả trứng béo thơm và nước mắm kẹo.',
    imgUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c',
    isFavorite: true,
    ingredients: [
      { name: 'Gạo tấm', quantity: 150, unit: 'g' },
      { name: 'Sườn cốt lết', quantity: 1, unit: 'miếng' },
      { name: 'Chả trứng hấp', quantity: 1, unit: 'lát' },
      { name: 'Bì heo', quantity: 30, unit: 'g' },
      { name: 'Mỡ hành', quantity: 15, unit: 'ml' }
    ]
  },
  {
    id: 5,
    name: 'Matcha Latte',
    description: 'Thức uống thơm thanh dịu nhẹ từ bột trà xanh Nhật Bản hòa quyện cùng sữa tươi.',
    imgUrl: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a',
    isFavorite: false,
    ingredients: [
      { name: 'Bột Matcha nguyên chất', quantity: 5, unit: 'g' },
      { name: 'Sữa tươi không đường', quantity: 150, unit: 'ml' },
      { name: 'Nước ấm (80°C)', quantity: 40, unit: 'ml' },
      { name: 'Sữa đặc / Đường nước', quantity: 15, unit: 'ml' }
    ]
  },
  {
    id: 6,
    name: 'Steak Thăn Nội Bò',
    description: 'Bít tết bò Mỹ mềm mọng sốt tiêu đen kèm khoai tây chiên giòn.',
    imgUrl: 'https://images.unsplash.com/photo-1558030006-450675393462',
    isFavorite: true,
    ingredients: [
      { name: 'Thăn nội bò (Tenderloin)', quantity: 250, unit: 'g' },
      { name: 'Bơ lạt', quantity: 20, unit: 'g' },
      { name: 'Tỏi & Lá hương thảo (Rosemary)', quantity: 15, unit: 'g' },
      { name: 'Sốt tiêu đen', quantity: 50, unit: 'ml' }
    ]
  },
  {
    id: 7,
    name: 'Mì Ramen Tonkotsu',
    description: 'Mì Ramen Nhật Bản với nước dùng xương heo hầm béo ngậy và thịt xá xíu Chashu.',
    imgUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624',
    isFavorite: false,
    ingredients: [
      { name: 'Sợi mì Ramen', quantity: 150, unit: 'g' },
      { name: 'Nước dùng Tonkotsu', quantity: 400, unit: 'ml' },
      { name: 'Thịt Chashu', quantity: 3, unit: 'lát' },
      { name: 'Trứng ngâm tương (Ajitsuke Tamago)', quantity: 1, unit: 'quả' },
      { name: 'Rong biển & Hành lá', quantity: 10, unit: 'g' }
    ]
  },
  {
    id: 8,
    name: 'Phở Bò Tái Nạm',
    description: 'Món ăn quốc hồn quốc túy Việt Nam với nước dùng đậm đà hương thảo mộc và thịt bò mềm thơm.',
    imgUrl: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43',
    isFavorite: true,
    ingredients: [
      { name: 'Bánh phở tươi', quantity: 180, unit: 'g' },
      { name: 'Thịt bò tái & nạm', quantity: 120, unit: 'g' },
      { name: 'Nước dùng hầm xương bò', quantity: 450, unit: 'ml' },
      { name: 'Hành tây & Hành lá', quantity: 20, unit: 'g' },
      { name: 'Rau quế & Ngò gai', quantity: 15, unit: 'g' }
    ]
  },
  {
    id: 9,
    name: 'Gà Rán Sốt Cay Hàn Quốc',
    description: 'Gà rán giòn rụm áo lớp sốt Yangnyeom ngọt cay chuẩn vị Street food Seoul.',
    imgUrl: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58',
    isFavorite: false,
    ingredients: [
      { name: 'Cánh / Đùi gà', quantity: 300, unit: 'g' },
      { name: 'Bột chiên giòn', quantity: 80, unit: 'g' },
      { name: 'Sốt ớt Gochujang', quantity: 40, unit: 'g' },
      { name: 'Mật ong & Tỏi băm', quantity: 20, unit: 'g' },
      { name: 'Mè rang', quantity: 5, unit: 'g' }
    ]
  },
  {
    id: 10,
    name: 'Súp Kem Bí Đỏ',
    description: 'Súp bí đỏ sánh mịn, béo nhẹ vị kem tươi và thơm thoang thoảng hương bơ nướng.',
    imgUrl: 'https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a',
    isFavorite: false,
    ingredients: [
      { name: 'Bí đỏ nướng', quantity: 250, unit: 'g' },
      { name: 'Kem tươi (Whipping Cream)', quantity: 50, unit: 'ml' },
      { name: 'Bơ lạt', quantity: 15, unit: 'g' },
      { name: 'Hành tây băm', quantity: 30, unit: 'g' },
      { name: 'Bánh mì nướng giòn (Croutons)', quantity: 20, unit: 'g' }
    ]
  },
  {
    id: 11,
    name: 'Cơm Chiên Hải Sản',
    description: 'Cơm chiên tôm mực giòn rụm, hạt cơm vàng ươm tơi xốp quện cùng trứng gà.',
    imgUrl: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b',
    isFavorite: true,
    ingredients: [
      { name: 'Cơm nguội', quantity: 200, unit: 'g' },
      { name: 'Tôm tươi & Mực ống', quantity: 100, unit: 'g' },
      { name: 'Trứng gà', quantity: 2, unit: 'quả' },
      { name: 'Dưa leo & Cà rốt xắt hạt lựu', quantity: 40, unit: 'g' },
      { name: 'Hành lá & Nước mắm', quantity: 15, unit: 'g' }
    ]
  },
  {
    id: 12,
    name: 'Tiramisu Cổ Điển',
    description: 'Món bánh tráng miệng nước Ý thơm nồng vị cà phê Espresso, rượu Rum và phô mai Mascarpone.',
    imgUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9',
    isFavorite: true,
    ingredients: [
      { name: 'Bánh sâm-panh (Ladyfingers)', quantity: 8, unit: 'cái' },
      { name: 'Phô mai Mascarpone', quantity: 150, unit: 'g' },
      { name: 'Cà phê Espresso đậm đặc', quantity: 60, unit: 'ml' },
      { name: 'Bột Ca-cao đắng', quantity: 10, unit: 'g' },
      { name: 'Kem tươi & Đường bột', quantity: 80, unit: 'g' }
    ]
  },
  {
    id: 13,
    name: 'Phở Bò Tái Nạm',
    description: 'Nước dùng đậm đà ninh từ xương ống, thơm nồng hoa hồi, thảo quả ăn kèm thịt bò mềm mọng.',
    imgUrl: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43',
    isFavorite: false,
    ingredients: [
      { name: 'Bánh phở tươi', quantity: 200, unit: 'g' },
      { name: 'Thịt bò (tái, nạm)', quantity: 120, unit: 'g' },
      { name: 'Nước dùng xương phở', quantity: 400, unit: 'ml' },
      { name: 'Hành tây & Hành lá', quantity: 30, unit: 'g' },
      { name: 'Rau thơm các loại', quantity: 50, unit: 'g' }
    ]
  },
  {
    id: 14,
    name: 'Bún Chả Hà Nội',
    description: 'Chả viên và chả miếng nướng than hoa thơm xém cạnh, ngập trong nước chấm chua ngọt đậm đà.',
    imgUrl: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec',
    isFavorite: true,
    ingredients: [
      { name: 'Bún tươi', quantity: 200, unit: 'g' },
      { name: 'Thịt ba chỉ & Thịt nạc vai băm', quantity: 150, unit: 'g' },
      { name: 'Nước mắm pha chua ngọt', quantity: 150, unit: 'ml' },
      { name: 'Đu đủ & Cà rốt ngâm giấm', quantity: 50, unit: 'g' },
      { name: 'Rau sống ăn kèm', quantity: 80, unit: 'g' }
    ]
  },
  {
    id: 16,
    name: 'Lẩu Thái Hải Sản Tôm Hùm',
    description: 'Nước lẩu chua cay bùng vị lá chanh Thái, sả, ớt quyện cùng hải sản tươi sống ngọt thanh.',
    imgUrl: 'https://images.unsplash.com/photo-1547592166-23ac45744acd',
    isFavorite: true,
    ingredients: [
      { name: 'Tôm, mực & Nghêu tươi', quantity: 250, unit: 'g' },
      { name: 'Gói cốt lẩu Thái', quantity: 50, unit: 'g' },
      { name: 'Nấm kim针 & Nấm rơm', quantity: 100, unit: 'g' },
      { name: 'Rau nhúng lẩu (Cần nước, Cải cúc)', quantity: 150, unit: 'g' },
      { name: 'Bún hoặc Mì gói', quantity: 100, unit: 'g' }
    ]
  },
  {
    id: 17,
    name: 'Bánh Mỳ Phô Mai Bơ Tỏi',
    description: 'Vỏ bánh giòn rụm đẫm bơ tỏi thơm lừng, nhân phô mai Cream Cheese béo ngậy tan chảy.',
    imgUrl: 'https://images.unsplash.com/photo-1572449043416-55f4685c9bb7',
    isFavorite: false,
    ingredients: [
      { name: 'Bánh mì mì tròn', quantity: 1, unit: 'cái' },
      { name: 'Phô mai Cream Cheese', quantity: 100, unit: 'g' },
      { name: 'Bơ lạt nung chảy', quantity: 50, unit: 'g' },
      { name: 'Tỏi băm & Lá mùi tây (Parsley)', quantity: 20, unit: 'g' },
      { name: 'Sữa đặc', quantity: 15, unit: 'g' }
    ]
  },
  {
    id: 18,
    name: 'Bò Lúc Lắc Hạt Tiêu Xanh',
    description: 'Thịt bò thăn mềm mọng cắt khối vuông xào lửa lớn cùng ớt đà lạt và sốt tiêu xanh đậm đà.',
    imgUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947',
    isFavorite: true,
    ingredients: [
      { name: 'Thịt thăn bò', quantity: 200, unit: 'g' },
      { name: 'Ớt chuông xanh đỏ & Hành tây', quantity: 100, unit: 'g' },
      { name: 'Sốt dầu hàu & Hắc xì dầu', quantity: 20, unit: 'g' },
      { name: 'Tiêu xanh tươi', quantity: 10, unit: 'g' },
      { name: 'Bơ lạt', quantity: 10, unit: 'g' }
    ]
  },
  {
    id: 19,
    name: 'Súp Kem Nấm Bào Ngư',
    description: 'Súp kem sánh mịn, béo nhẹ quyện cùng vị ngọt tự nhiên của các loại nấm tươi.',
    imgUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554',
    isFavorite: false,
    ingredients: [
      { name: 'Nấm tươi (Bào ngư, Nấm mỡ)', quantity: 150, unit: 'g' },
      { name: 'Whipping Cream (Kem tươi)', quantity: 80, unit: 'ml' },
      { name: 'Nước dùng gà', quantity: 200, unit: 'ml' },
      { name: 'Hành tây băm nhỏ', quantity: 30, unit: 'g' },
      { name: 'Bơ & Bột mì', quantity: 20, unit: 'g' }
    ]
  },
  {
    id: 20,
    name: 'Gà Rán Sốt Cay Hàn Quốc',
    description: 'Gà giòn rụm phủ lớp sốt Gochujang chua ngọt cay nồng đặc trưng, rắc vừng rang thơm phức.',
    imgUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec',
    isFavorite: true,
    ingredients: [
      { name: 'Cánh & Đùi gà tươi', quantity: 300, unit: 'g' },
      { name: 'Tương ớt Hàn Quốc (Gochujang)', quantity: 40, unit: 'g' },
      { name: 'Bột chiên giòn', quantity: 80, unit: 'g' },
      { name: 'Mật ong & Tỏi băm', quantity: 25, unit: 'g' },
      { name: 'Mè trắng rang', quantity: 5, unit: 'g' }
    ]
  },
  {
    id: 21,
    name: 'Matcha Latté Đá Xay',
    description: 'Thức uống thanh mát từ bột trà xanh Uji Matcha Nhật Bản đậm vị thanh nhẹ quyện kem tươi.',
    imgUrl: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a',
    isFavorite: false,
    ingredients: [
      { name: 'Bột Matcha nguyên chất', quantity: 5, unit: 'g' },
      { name: 'Sữa tươi không đường', quantity: 120, unit: 'ml' },
      { name: 'Sữa đặc & Siro đường', quantity: 30, unit: 'ml' },
      { name: 'Kem Whipping trang trí', quantity: 30, unit: 'g' },
      { name: 'Đá viên', quantity: 150, unit: 'g' }
    ]
  },
  {
    id: 22,
    name: 'Pudding Mango Sữa Chua',
    description: 'Món tráng miệng thanh mát với lớp pudding dẻo mịn vị xoài chín ngọt lịm kết hợp sữa chua.',
    imgUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87',
    isFavorite: false,
    ingredients: [
      { name: 'Xoài chín xay nhuyễn', quantity: 120, unit: 'g' },
      { name: 'Sữa chua không đường', quantity: 100, unit: 'g' },
      { name: 'Lá Gelatin', quantity: 5, unit: 'g' },
      { name: 'Sữa tươi & Đường', quantity: 50, unit: 'ml' },
      { name: 'Xoài xắt hạt lựu trang trí', quantity: 30, unit: 'g' }
    ]
  },
  {
    id: 24,
    name: 'Bún Bò Huế',
    description: 'Nước dùng đậm đà thơm nồng mùi mắm ruốc và sả, ăn kèm giò heo, huyết và chả cua.',
    imgUrl: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43',
    isFavorite: true,
    ingredients: [
      { name: 'Bún tươi sợi to', quantity: 200, unit: 'g' },
      { name: 'Nạm bò & Giò heo', quantity: 150, unit: 'g' },
      { name: 'Chả cua & Huyết heo', quantity: 50, unit: 'g' },
      { name: 'Nước dùng bún bò (mắm ruốc, sả)', quantity: 400, unit: 'ml' },
      { name: 'Rau muống bào & Bắp chuối', quantity: 80, unit: 'g' }
    ]
  },
  {
    id: 25,
    name: 'Gỏi Cuốn Tôm Thịt',
    description: 'Món ăn thanh mát với tôm luộc, thịt luộc, bún và rau sống bọc trong bánh tráng dẻo thơm.',
    imgUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb',
    isFavorite: false,
    ingredients: [
      { name: 'Bánh tráng dẻo', quantity: 4, unit: 'cái' },
      { name: 'Tôm thẻ luộc', quantity: 8, unit: 'con' },
      { name: 'Thịt ba chỉ luộc', quantity: 80, unit: 'g' },
      { name: 'Bún tươi & Rau sống, hẹ', quantity: 100, unit: 'g' },
      { name: 'Sốt tương đen hẹ đậu phụng', quantity: 50, unit: 'g' }
    ]
  },
  {
    id: 26,
    name: 'Cao Lầu Hội An',
    description: 'Sợi cao lầu vàng giòn dai đặc trưng ăn cùng thịt xá xíu, xá xíu giòn và rau sống Trà Quế.',
    imgUrl: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec',
    isFavorite: false,
    ingredients: [
      { name: 'Sợi cao lầu', quantity: 200, unit: 'g' },
      { name: 'Thịt heo xá xíu', quantity: 100, unit: 'g' },
      { name: 'Bánh cao lầu chiên giòn', quantity: 20, unit: 'g' },
      { name: 'Nước sốt xá xíu đậm đà', quantity: 50, unit: 'ml' },
      { name: 'Rau đắng & Cải con', quantity: 50, unit: 'g' }
    ]
  },
  {
    id: 27,
    name: 'Bánh Xèo Miền Tây',
    description: 'Vỏ bánh vàng giòn rụm béo ngậy nước cốt dừa, nhân tôm thịt nấm củ sắn thơm lừng.',
    imgUrl: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0',
    isFavorite: true,
    ingredients: [
      { name: 'Bột bánh xèo pha cốt dừa', quantity: 150, unit: 'g' },
      { name: 'Tôm & Thịt heo thái mỏng', quantity: 100, unit: 'g' },
      { name: 'Giá đỗ & Củ sắn', quantity: 80, unit: 'g' },
      { name: 'Nước mắm tỏi ớt chua ngọt', quantity: 60, unit: 'ml' },
      { name: 'Rau rừng, cải xanh ăn kèm', quantity: 100, unit: 'g' }
    ]
  },
  {
    id: 28,
    name: 'Bún Riêu Cua Đồng',
    description: 'Nước dùng chua thanh vị cà chua và giấm bỗng, ngọt đậm đà từ riêu cua đồng nguyên chất.',
    imgUrl: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43',
    isFavorite: false,
    ingredients: [
      { name: 'Bún tươi', quantity: 200, unit: 'g' },
      { name: 'Riêu cua đồng', quantity: 100, unit: 'g' },
      { name: 'Đậu hũ chiên & Đậu huyết', quantity: 60, unit: 'g' },
      { name: 'Cà chua & Giấm bỗng', quantity: 80, unit: 'g' },
      { name: 'Rau kinh giới, tía tô', quantity: 50, unit: 'g' }
    ]
  },
  {
    id: 29,
    name: 'Cơm Khay Gà Chiên Mắm',
    description: 'Cánh gà chiên giòn đẫm sốt nước mắm tỏi ớt dẻo quánh, ăn cùng cơm trắng nóng hổi.',
    imgUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec',
    isFavorite: true,
    ingredients: [
      { name: 'Cơm trắng', quantity: 200, unit: 'g' },
      { name: 'Cánh gà chiên giòn', quantity: 200, unit: 'g' },
      { name: 'Sốt mắm tỏi ớt kẹo', quantity: 30, unit: 'g' },
      { name: 'Dưa leo & Cà chua ăn kèm', quantity: 50, unit: 'g' }
    ]
  },
  {
    id: 30,
    name: 'Bánh Cuốn Nóng Thịt Băm',
    description: 'Lớp bánh tráng mỏng dẻo mướt cuốn nhân thịt băm mộc nhĩ, rắc hành phi thơm phức.',
    imgUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb',
    isFavorite: false,
    ingredients: [
      { name: 'Bột bánh cuốn tráng tươi', quantity: 200, unit: 'g' },
      { name: 'Thịt nạc băm & Mộc nhĩ', quantity: 100, unit: 'g' },
      { name: 'Chả lụa cắt lát', quantity: 50, unit: 'g' },
      { name: 'Hành phi giòn', quantity: 15, unit: 'g' },
      { name: 'Nước mắm ấm pha nhẹ', quantity: 100, unit: 'ml' }
    ]
  },
  {
    id: 31,
    name: 'Hủ Tếu Nam Vang',
    description: 'Sợi hủ tiếu dai ngon cùng nước dùng tôm mực thanh ngọt, đậm đà topping thịt băm, tôm, trứng cút.',
    imgUrl: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43',
    isFavorite: false,
    ingredients: [
      { name: 'Hủ tiếu khô Dai', quantity: 150, unit: 'g' },
      { name: 'Tôm tươi & Gan heo', quantity: 80, unit: 'g' },
      { name: 'Thịt heo băm', quantity: 50, unit: 'g' },
      { name: 'Nước dùng xương ống mực khô', quantity: 400, unit: 'ml' },
      { name: 'Tần ô, hẹ & Cần tây', quantity: 50, unit: 'g' }
    ]
  },
  {
    id: 32,
    name: 'Chả Giò Hải Sản Chiên Xù',
    description: 'Cuộn chả giò giòn tan lăn qua bột xù, nhân tôm mực phô mai béo ngậy hấp dẫn.',
    imgUrl: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0',
    isFavorite: true,
    ingredients: [
      { name: 'Tôm & Mực quết dẻo', quantity: 120, unit: 'g' },
      { name: 'Bánh tráng bò bía & Bột xù', quantity: 50, unit: 'g' },
      { name: 'Sốt Mayonnaise & Cà rốt', quantity: 30, unit: 'g' },
      { name: 'Sốt xí muội chấm kèm', quantity: 30, unit: 'g' }
    ]
  },
  {
    id: 33,
    name: 'Pizza Hải Sản Sốt Pesto',
    description: 'Đế bánh Pizza nướng củi giòn xốp, phủ sốt húng tây Pesto xanh mướt và hải sản tươi ngon.',
    imgUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591',
    isFavorite: false,
    ingredients: [
      { name: 'Đế Pizza 20cm', quantity: 1, unit: 'cái' },
      { name: 'Tôm, Mực & Thanh cua', quantity: 120, unit: 'g' },
      { name: 'Phô mai Mozzarella bào', quantity: 100, unit: 'g' },
      { name: 'Sốt húng tây Pesto', quantity: 40, unit: 'g' }
    ]
  },
  {
    id: 34,
    name: 'Mì Carbonara Kem Nấm',
    description: 'Sợi mì Ý quện sốt kem béo ngậy, thịt nguội Bacon áp chảo giòn và lòng đỏ trứng gà thơm phức.',
    imgUrl: 'https://images.unsplash.com/photo-1612874742237-6526221588e3',
    isFavorite: true,
    ingredients: [
      { name: 'Mì Ý Spaghetti', quantity: 100, unit: 'g' },
      { name: 'Thịt xông khói Bacon', quantity: 60, unit: 'g' },
      { name: 'Kem tươi Whipping', quantity: 80, unit: 'ml' },
      { name: 'Lòng đỏ trứng gà', quantity: 1, unit: 'quả' },
      { name: 'Phô mai Parmesan', quantity: 20, unit: 'g' }
    ]
  },
  {
    id: 35,
    name: 'Sườn Cừu Nướng Món Pháp',
    description: 'Sườn cừu mọng nước nướng thảo mộc rosemary, ăn kèm sốt vang đỏ và khoai tây nghiền béo mịn.',
    imgUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947',
    isFavorite: false,
    ingredients: [
      { name: 'Sườn cừu nguyên tảng', quantity: 250, unit: 'g' },
      { name: 'Lá hương thảo (Rosemary)', quantity: 5, unit: 'g' },
      { name: 'Sốt rượu vang đỏ', quantity: 40, unit: 'ml' },
      { name: 'Khoai tây nghiền bơ', quantity: 100, unit: 'g' }
    ]
  },
  {
    id: 36,
    name: 'Hamburger Bò Phô Mai Béo',
    description: 'Vỏ bánh mì Mềm thơm bơ, nhân thịt bò Úc xay nướng than kèm phô mai Cheddar tan chảy.',
    imgUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd',
    isFavorite: true,
    ingredients: [
      { name: 'Vỏ bánh Hamburger', quantity: 1, unit: 'cái' },
      { name: 'Thịt bò Úc xay ép viên', quantity: 150, unit: 'g' },
      { name: 'Phô mai Cheddar lát', quantity: 2, unit: 'lát' },
      { name: 'Xà lách, cà chua, hành tây', quantity: 50, unit: 'g' },
      { name: 'Sốt Burger đặc biệt', quantity: 25, unit: 'g' }
    ]
  },
  {
    id: 37,
    name: 'Salmon Steak Sốt Bơ Chanh',
    description: 'Cá hồi Na-uy áp chảo chín tới da giòn rụm, quyện sốt bơ chanh vàng thơm ngậy đượm vị thanh.',
    imgUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2',
    isFavorite: false,
    ingredients: [
      { name: 'Fillet cá hồi tươi', quantity: 180, unit: 'g' },
      { name: 'Bơ lạt & Nước cốt chanh vàng', quantity: 30, unit: 'g' },
      { name: 'Măng tây xào bơ', quantity: 80, unit: 'g' },
      { name: 'Tiêu đen & Muối biển', quantity: 5, unit: 'g' }
    ]
  },
  {
    id: 38,
    name: 'Cơm Cà Rêu Nhật Bản',
    description: 'Cơm trắng ăn kèm sốt cà ri Nhật đậm đà, khoai tây, cà rốt và thịt heo chiên xù Tonkatsu.',
    imgUrl: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b',
    isFavorite: false,
    ingredients: [
      { name: 'Cơm dẻo Nhật Bản', quantity: 200, unit: 'g' },
      { name: 'Thịt heo chiên xù Tonkatsu', quantity: 120, unit: 'g' },
      { name: 'Viên viên sốt cà ri Nhật', quantity: 40, unit: 'g' },
      { name: 'Khoai tây & Cà rốt hầm', quantity: 80, unit: 'g' }
    ]
  },
  {
    id: 39,
    name: 'Cơm Thố Dolsot Bibimbap',
    description: 'Cơm trộn thố đá Hàn Quốc giòn cháy đáy, xếp đầy thịt bò xào, rau củ và trứng lòng đào.',
    imgUrl: 'https://images.unsplash.com/photo-1553163147-622ab57be1c7',
    isFavorite: true,
    ingredients: [
      { name: 'Cơm trắng', quantity: 200, unit: 'g' },
      { name: 'Thịt bò ướp gia vị', quantity: 80, unit: 'g' },
      { name: 'Nấm kim针, giá ủ, dưa leo', quantity: 100, unit: 'g' },
      { name: 'Trứng gà ốp la lòng đào', quantity: 1, unit: 'quả' },
      { name: 'Sốt ớt Gochujang trộn cơm', quantity: 30, unit: 'g' }
    ]
  },
  {
    id: 40,
    name: 'Súp Tom Yum Goong',
    description: 'Món súp tôm cay nồng danh tiếng Thái Lan với hương vị sả, ớt, riềng và nước cốt dừa béo ngậy.',
    imgUrl: 'https://images.unsplash.com/photo-1547592166-23ac45744acd',
    isFavorite: false,
    ingredients: [
      { name: 'Tôm sú tươi', quantity: 150, unit: 'g' },
      { name: 'Sốt Tom Yum & Nước cốt dừa', quantity: 60, unit: 'g' },
      { name: 'Nấm rơm tươi', quantity: 50, unit: 'g' },
      { name: 'Sả, lá chanh, riềng, ớt', quantity: 30, unit: 'g' }
    ]
  },
  {
    id: 41,
    name: 'Dimsum Há Cảo Tôm Thịt',
    description: 'Vỏ bánh mỏng trong suốt bọc nhân tôm tươi giòn sần sật, hấp chín trong xửng tre thơm nức.',
    imgUrl: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c',
    isFavorite: false,
    ingredients: [
      { name: 'Há cáo tôm đông lạnh/tươi', quantity: 6, unit: 'viên' },
      { name: 'Nước tương Dimsum pha chế', quantity: 30, unit: 'ml' },
      { name: 'Dầu mè & Tương ớt Sa tế', quantity: 10, unit: 'g' }
    ]
  },
  {
    id: 42,
    name: 'Cơm Gà Hải Nam',
    description: 'Cơm nấu bằng nước luộc gà thơm nức hạt vàng ươm, ăn cùng thịt gà luộc dẻo mềm giòn da.',
    imgUrl: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b',
    isFavorite: true,
    ingredients: [
      { name: 'Cơm nấu mỡ gà & gừng', quantity: 200, unit: 'g' },
      { name: 'Thịt gà luộc chặt phay', quantity: 180, unit: 'g' },
      { name: 'Sốt gừng tỏi & Nước tương', quantity: 40, unit: 'ml' },
      { name: 'Dưa leo & Rau răm', quantity: 30, unit: 'g' }
    ]
  },
  {
    id: 43,
    name: 'Cơm Chiên Dương Châu',
    description: 'Cơm chiên hạt vàng óng ánh kết hợp lạp xưởng, đậu Hà Lan, tôm khô và trứng chiên xắt nhỏ.',
    imgUrl: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b',
    isFavorite: false,
    ingredients: [
      { name: 'Cơm nguội dẻo', quantity: 200, unit: 'g' },
      { name: 'Lạp xưởng & Thịt xá xíu', quantity: 60, unit: 'g' },
      { name: 'Đậu Hà Lan & Cà rốt hạt lựu', quantity: 40, unit: 'g' },
      { name: 'Trứng gà', quantity: 2, unit: 'quả' }
    ]
  },
  {
    id: 44,
    name: 'Trà Sữa Bơ Nướng Ô Long',
    description: 'Trà ô long đậm vị kết hợp vị bơ kem nướng thơm lừng béo ngậy kèm trân châu đường đen.',
    imgUrl: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a',
    isFavorite: true,
    ingredients: [
      { name: 'Cốt trà Ô long đậm', quantity: 150, unit: 'ml' },
      { name: 'Bột bơ & Sữa đặc', quantity: 40, unit: 'g' },
      { name: 'Kem Macchiato nướng', quantity: 30, unit: 'g' },
      { name: 'Trân châu đường đen', quantity: 50, unit: 'g' }
    ]
  },
  {
    id: 45,
    name: 'Trà Trái Cây Nhiệt Đới',
    description: 'Nước trà nhài thanh mát kết hợp sốt chanh dây, dưa hấu, xoài tươi xắt miếng giải nhiệt.',
    imgUrl: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd',
    isFavorite: false,
    ingredients: [
      { name: 'Cốt trà lục trà nhài', quantity: 150, unit: 'ml' },
      { name: 'Mứt chanh dây & Đường tắc', quantity: 30, unit: 'ml' },
      { name: 'Trái cây tươi (Xoài, Dưa hấu, Tắc)', quantity: 80, unit: 'g' },
      { name: 'Đá viên', quantity: 150, unit: 'g' }
    ]
  },
  {
    id: 46,
    name: 'Cà Phê Muối Xứ Huế',
    description: 'Sự kết hợp hoàn hảo giữa vị cà phê phin đậm đà và lớp lớp kem sữa vị muối mặn nhẹ béo thơm.',
    imgUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd',
    isFavorite: true,
    ingredients: [
      { name: 'Cà phê phin nguyên chất', quantity: 50, unit: 'ml' },
      { name: 'Kem béo mặn vị muối', quantity: 40, unit: 'ml' },
      { name: 'Sữa đặc ngọt', quantity: 20, unit: 'ml' },
      { name: 'Đá viên', quantity: 100, unit: 'g' }
    ]
  },
  {
    id: 47,
    name: 'Smoothie Bơ Đậu Phụng',
    description: 'Sinh tố chuối chín và bơ đậu phụng béo ngậy, giàu năng lượng cho ngày mới tràn đầy sức sống.',
    imgUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888',
    isFavorite: false,
    ingredients: [
      { name: 'Chuối đông lạnh', quantity: 1, unit: 'quả' },
      { name: 'Bơ đậu phụng nguyên chất', quantity: 30, unit: 'g' },
      { name: 'Sữa tươi không đường', quantity: 100, unit: 'ml' },
      { name: 'Hạt chia trang trí', quantity: 5, unit: 'g' }
    ]
  },
  {
    id: 48,
    name: 'Bánh Soufflé Pando dẻo',
    description: 'Bánh bông lan Soufflé kiểu Nhật mềm xốp như mây, phủ sốt kem dâu tây chua ngọt thanh dịu.',
    imgUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87',
    isFavorite: false,
    ingredients: [
      { name: 'Lòng trắng trứng đánh bông', quantity: 2, unit: 'quả' },
      { name: 'Bột mì số 8', quantity: 40, unit: 'g' },
      { name: 'Sốt dâu tây tươi', quantity: 30, unit: 'g' },
      { name: 'Đường tuyết rắc mặt', quantity: 10, unit: 'g' }
    ]
  },
  {
    id: 49,
    name: 'Cheesecake Chanh Dây',
    description: 'Bánh phô mai nướng đế giòn thơm, phủ sốt chanh dây chua ngọt óng ánh kích thích vị giác.',
    imgUrl: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad',
    isFavorite: true,
    ingredients: [
      { name: 'Cream cheese', quantity: 120, unit: 'g' },
      { name: 'Nước cốt chanh dây tươi', quantity: 40, unit: 'ml' },
      { name: 'Đế bánh quy bơ nghiền', quantity: 50, unit: 'g' },
      { name: 'Whipping cream', quantity: 50, unit: 'ml' }
    ]
  },
  {
    id: 50,
    name: 'Chè Thái Trái Cây Sầu Riêng',
    description: 'Chè Thái ngọt thanh mát lạnh béo ngậy vị nước cốt dừa và cơm sầu riêng, kèm nhãn, thạch dừa.',
    imgUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87',
    isFavorite: true,
    ingredients: [
      { name: 'Cơm sầu riêng tươi', quantity: 50, unit: 'g' },
      { name: 'Mít, Nhãn, Thốt nốt', quantity: 80, unit: 'g' },
      { name: 'Thạch sương sa xanh', quantity: 40, unit: 'g' },
      { name: 'Nước cốt dừa pha sữa', quantity: 100, unit: 'ml' }
    ]
  },
  {
    id: 51,
    name: 'Bánh Croissant Bơ Tỏi Phô Mai',
    description: 'Bánh sừng bò ngàn lớp xốp giòn, thơm nức hương bơ Pháp đẫm nhân phô mai bơ tỏi.',
    imgUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a',
    isFavorite: false,
    ingredients: [
      { name: 'Bánh Croissant bơ Pháp', quantity: 1, unit: 'cái' },
      { name: 'Sốt bơ tỏi lá thơm', quantity: 30, unit: 'g' },
      { name: 'Phô mai Mozzarella kéo sợi', quantity: 40, unit: 'g' }
    ]
  },
  {
    id: 52,
    name: 'Mochi Kem Lạnh Dâu Tây',
    description: 'Vỏ bánh mochi dẻo mềm mịn bọc nhân kem lạnh dâu tây ngọt mát dịu dàng.',
    imgUrl: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb',
    isFavorite: false,
    ingredients: [
      { name: 'Bột nếp Mochi dẻo', quantity: 50, unit: 'g' },
      { name: 'Kem lạnh vị dâu tây', quantity: 60, unit: 'g' },
      { name: 'Mứt dâu tây tươi tươi', quantity: 15, unit: 'g' }
    ]
  },
];
