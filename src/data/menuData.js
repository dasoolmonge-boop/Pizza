const rawMenuData = {
  sets: [
    {
      id: "set-kushtug",
      name: 'Набор "КУШТУГ"',
      price: 3699,
      oldPrice: null,
      description: "Пиццы: Мясная 33см, Пепперони 33см, Охотничья 33см, Куриный Ранч 33см. Роллы: Запеченный с курицей, Чикен темпура, Лава с крабом. Закуски: Наггетсы, Картофель фри. Напиток: Кола 1л.",
      image: "/assets/images/034da6b4-c6ba-4a84-a8d2-585d8c5bf86c.jpg"
    },
    {
      id: "set-chicken",
      name: 'Набор "ЧИКЕН"',
      price: 1599,
      oldPrice: null,
      description: 'Пицца "Куриный ранч", Запеченный с курицей, Наггетсы 1п, Фри 1п, Кола 1л',
      image: "/assets/images/0db362ce-607f-4fda-99b8-44fdcf825314.jpg",
      discount: "-15%"
    },
    {
      id: "set-prazdnichny",
      name: 'Набор "ПРАЗДНИЧНЫЙ"',
      price: 5699,
      oldPrice: null,
      description: 'Пиццы: Гавайская, Карбонара, Пепперони, Охотничья, Куриный Ранч. Роллы: Конверт с курицей, Калифорния с крабом, Лава с курицей, Запеченный с лососем. Закуски: Картофель фри 2п, Наггетсы 2п, Кола 2шт',
      image: "/assets/images/2026231f-6b20-49e3-8b74-bec6e7618b56.jpg"
    },
    {
      id: "set-oozhum-okean",
      name: 'Набор "ООЖУМ ОКЕАН"',
      price: 2499,
      oldPrice: null,
      description: 'Мясная Барбекю 33см, Пепперони 33см, Темпура с крабом, Калифорния с курицей, Наггетсы, Картофель фри, Кола 1л, Соус барбекью и сырный',
      image: "/assets/images/402375ae-b6e4-4aeb-9cf7-999def17ca13.jpg",
      discount: "-20%"
    },
    {
      id: "set-3-pizzas",
      name: 'Набор "3 ПИЦЦЫ"',
      price: 1899,
      oldPrice: 2410,
      description: 'Мясная Барбекю, Мясная, Куриный Ранч, Кола 1л',
      image: "/assets/images/aaf9e741-b430-4ef5-8ab6-365a21fc1bd8.jpg",
      discount: "-20%"
    },
    {
      id: "set-topoviy",
      name: 'Набор "ТОПОВЫЙ"',
      price: 2999,
      oldPrice: null,
      description: 'Пицца Охотничья 33, Пицца Мясная 33, Крылышки 12шт, Конверт с курицей, Запеченный с крабом, Картофель фри 1п, Кола 1л',
      image: "/assets/images/d4f0857b-2692-444a-9bd4-df30a3797317.jpg"
    },
    {
      id: "set-horam",
      name: 'Набор "ХОРАМ"',
      price: 1999,
      oldPrice: null,
      description: 'Пицца Четыре Сезона, Запеченный с лососем, Чикен темпура, Острые крылышки, Картофель фри, Кола 1л',
      image: "/assets/images/da0c244d-5637-42ad-a363-83a028b9a763.jpg"
    },
    {
      id: "set-para",
      name: 'Набор "ПАРА"',
      price: 1099,
      oldPrice: null,
      description: 'Пицца две половинки 33см "Пепперони и Мясная Барбекю", Конверт с курицей, Картофель фри, Кола 1л',
      image: "/assets/images/ea2e570e-fbdb-40e0-bdaa-5c22c2822b45.jpg"
    }
  ],
  pizzas: [
    { id: "pizza-1", name: "Мясная Барбекю", price: 699, description: "Моцарелла, бекон, ветчина, помидор, корнишон, соус барбекю", image: "/assets/images/a755c791-85a5-40d4-9616-50fce92a98c2.jpg" },
    { id: "pizza-2", name: "Пепперони", price: 689, description: "Моцарелла, пепперони", image: "/assets/images/a755c791-85a5-40d4-9616-50fce92a98c2.jpg" },
    { id: "pizza-3", name: "Гавайская", price: 689, description: "Моцарелла, ананас, ветчина, курица", image: "/assets/images/a755c791-85a5-40d4-9616-50fce92a98c2.jpg" },
    { id: "pizza-4", name: "Охотничья", price: 689, description: "Моцарелла, охотничьи колбаски, бекон, ветчина, помидор", image: "/assets/images/a755c791-85a5-40d4-9616-50fce92a98c2.jpg" },
    { id: "pizza-5", name: "Пицца с фри", price: 789, description: "Моцарелла, ветчина, бекон, курица, помидор, курица, фри", image: "/assets/images/a755c791-85a5-40d4-9616-50fce92a98c2.jpg" },
    { id: "pizza-6", name: "Мясная", price: 699, description: "Моцарелла, фарш, бекон, ветчина, корнишон", image: "/assets/images/a755c791-85a5-40d4-9616-50fce92a98c2.jpg" },
    { id: "pizza-7", name: "Карбонара", price: 689, description: "Моцарелла, ветчина, помидор, шампиньоны", image: "/assets/images/a755c791-85a5-40d4-9616-50fce92a98c2.jpg" },
    { id: "pizza-8", name: "Куриный Ранч", price: 699, description: "Моцарелла, курица, ветчина, помидоры", image: "/assets/images/a755c791-85a5-40d4-9616-50fce92a98c2.jpg" },
    { id: "pizza-9", name: "Четыре Сезона", price: 789, description: "Барбекю, пепперони, гавайская, мясная", image: "/assets/images/a755c791-85a5-40d4-9616-50fce92a98c2.jpg" },
    { id: "pizza-10", name: "Куриное Барбекю", price: 699, description: "Моцарелла, курица, ветчина, шампиньоны, помидоры, соус барбекю", image: "/assets/images/a755c791-85a5-40d4-9616-50fce92a98c2.jpg" },
    { id: "pizza-11", name: "Сливочная", price: 689, description: "Моцарелла, ветчина, курица, сливочный соус", image: "/assets/images/a755c791-85a5-40d4-9616-50fce92a98c2.jpg" },
    { id: "pizza-12", name: "Острая", price: 689, description: "Моцарелла, халапеньо, пепперони, курица, помидор", image: "/assets/images/a755c791-85a5-40d4-9616-50fce92a98c2.jpg" }
  ],
  snacks: [
    { id: "snack-1", name: "Наггетсы", price: 340, description: "Хрустящие куриные наггетсы", image: "/assets/images/0d80b90f-1136-44f6-a2e7-ea9a7b958cc4.jpg" },
    { id: "snack-2", name: "Острые крылышки", price: 390, description: "Куриные крылышки в острой панировке", image: "/assets/images/0d80b90f-1136-44f6-a2e7-ea9a7b958cc4.jpg" },
    { id: "snack-3", name: "Оригинальные крылышки", price: 390, description: "Классические куриные крылышки", image: "/assets/images/0d80b90f-1136-44f6-a2e7-ea9a7b958cc4.jpg" },
    { id: "snack-4", name: "Картофель фри", price: 260, description: "Золотистый картофель фри", image: "/assets/images/0d80b90f-1136-44f6-a2e7-ea9a7b958cc4.jpg" },
    { id: "snack-5", name: "Куриные стрипсы", price: 340, description: "Нежные куриные стрипсы", image: "/assets/images/0d80b90f-1136-44f6-a2e7-ea9a7b958cc4.jpg" },
    { id: "snack-6", name: "Крылышки 12 шт", price: 700, description: "Баскет крылышек", image: "/assets/images/0d80b90f-1136-44f6-a2e7-ea9a7b958cc4.jpg" },
    { id: "snack-7", name: "Крылышки 18 шт", price: 1100, description: "Баскет крылышек", image: "/assets/images/0d80b90f-1136-44f6-a2e7-ea9a7b958cc4.jpg" },
    { id: "snack-8", name: "Крылышки 24 шт", price: 1500, description: "Баскет крылышек", image: "/assets/images/0d80b90f-1136-44f6-a2e7-ea9a7b958cc4.jpg" },
    { id: "snack-9", name: "Крылышки 32 шт", price: 1900, description: "Баскет крылышек", image: "/assets/images/0d80b90f-1136-44f6-a2e7-ea9a7b958cc4.jpg" }
  ],
  drinks: [
    { id: "drink-1", name: "Облепиховый морс", price: 149, description: "Освежающий морс", image: "/assets/images/0d80b90f-1136-44f6-a2e7-ea9a7b958cc4.jpg" },
    { id: "drink-2", name: "Брусничный морс", price: 149, description: "Освежающий морс", image: "/assets/images/0d80b90f-1136-44f6-a2e7-ea9a7b958cc4.jpg" },
    { id: "drink-3", name: "Добрый Кола", price: 190, description: "Газированный напиток", image: "/assets/images/0d80b90f-1136-44f6-a2e7-ea9a7b958cc4.jpg" }
  ],
  burgers: [
    { id: "burger-1", name: "Чикен Бургер", price: 319, description: "С сочной куриной котлетой", image: "/assets/images/d309dc24-ab75-49ec-82aa-33877213d6d2.jpg" },
    { id: "burger-2", name: "Чизбургер", price: 319, description: "Классический чизбургер", image: "/assets/images/d309dc24-ab75-49ec-82aa-33877213d6d2.jpg" },
    { id: "burger-3", name: "Бургер с беконом", price: 329, description: "С хрустящим беконом", image: "/assets/images/d309dc24-ab75-49ec-82aa-33877213d6d2.jpg" },
    { id: "burger-4", name: "Бургер с двойной котлетой", price: 399, description: "Двойная порция мяса", image: "/assets/images/d309dc24-ab75-49ec-82aa-33877213d6d2.jpg" },
    { id: "burger-5", name: "Острый говяжий", price: 319, description: "Для любителей поострее", image: "/assets/images/d309dc24-ab75-49ec-82aa-33877213d6d2.jpg" }
  ],
  shawarma: [
    { id: "shawarma-1", name: "Классическая Шаурма", price: 319, description: "Традиционный рецепт", image: "/assets/images/d309dc24-ab75-49ec-82aa-33877213d6d2.jpg" },
    { id: "shawarma-2", name: "Шаурма с фри", price: 339, description: "С добавлением картофеля фри", image: "/assets/images/d309dc24-ab75-49ec-82aa-33877213d6d2.jpg" },
    { id: "shawarma-3", name: "Грибная Шаурма", price: 329, description: "С ароматными грибами", image: "/assets/images/d309dc24-ab75-49ec-82aa-33877213d6d2.jpg" },
    { id: "shawarma-4", name: "Шаурма с моцареллой", price: 329, description: "С нежным сыром", image: "/assets/images/d309dc24-ab75-49ec-82aa-33877213d6d2.jpg" }
  ],
  rolls: [
    { id: "roll-1", name: "Запеченный с крабом", price: 400, description: "Запеченный ролл", image: "/assets/images/e5e78c34-c8c7-45a7-808f-a4dd13613d26.jpg" },
    { id: "roll-2", name: "Запеченный с курицей", price: 400, description: "Запеченный ролл", image: "/assets/images/e5e78c34-c8c7-45a7-808f-a4dd13613d26.jpg" },
    { id: "roll-3", name: "Запеченный с лососем", price: 410, description: "Запеченный ролл", image: "/assets/images/e5e78c34-c8c7-45a7-808f-a4dd13613d26.jpg" },
    { id: "roll-4", name: "Темпура Чикен", price: 370, description: "Горячий ролл", image: "/assets/images/e5e78c34-c8c7-45a7-808f-a4dd13613d26.jpg" },
    { id: "roll-5", name: "Темпура Кани", price: 380, description: "Горячий ролл", image: "/assets/images/e5e78c34-c8c7-45a7-808f-a4dd13613d26.jpg" },
    { id: "roll-6", name: "Темпура Сяке", price: 380, description: "Горячий ролл", image: "/assets/images/e5e78c34-c8c7-45a7-808f-a4dd13613d26.jpg" },
    { id: "roll-7", name: "Лава с крабом", price: 360, description: "Нежная лава", image: "/assets/images/e5e78c34-c8c7-45a7-808f-a4dd13613d26.jpg" },
    { id: "roll-8", name: "Лава с курицей", price: 360, description: "Нежная лава", image: "/assets/images/e5e78c34-c8c7-45a7-808f-a4dd13613d26.jpg" },
    { id: "roll-9", name: "Лава с лососем", price: 370, description: "Нежная лава", image: "/assets/images/e5e78c34-c8c7-45a7-808f-a4dd13613d26.jpg" },
    { id: "roll-10", name: "Филадельфия", price: 400, description: "Классический холодный ролл", image: "/assets/images/e5e78c34-c8c7-45a7-808f-a4dd13613d26.jpg" },
    { id: "roll-11", name: "Калифорния с курицей", price: 380, description: "Холодный ролл", image: "/assets/images/e5e78c34-c8c7-45a7-808f-a4dd13613d26.jpg" },
    { id: "roll-12", name: "Калифорния с крабом", price: 380, description: "Холодный ролл", image: "/assets/images/e5e78c34-c8c7-45a7-808f-a4dd13613d26.jpg" },
    { id: "roll-13", name: "Калифорния с лососем", price: 390, description: "Холодный ролл", image: "/assets/images/e5e78c34-c8c7-45a7-808f-a4dd13613d26.jpg" },
    { id: "roll-15", name: "Конверт с курицей", price: 400, description: "Фирменный конверт", image: "/assets/images/e5e78c34-c8c7-45a7-808f-a4dd13613d26.jpg" },
    { id: "roll-16", name: "Конверт с лососем", price: 410, description: "Фирменный конверт", image: "/assets/images/e5e78c34-c8c7-45a7-808f-a4dd13613d26.jpg" }
  ]
};

const base = import.meta.env.BASE_URL || '/';

export const menuData = Object.keys(rawMenuData).reduce((acc, category) => {
  acc[category] = rawMenuData[category].map(item => ({
    ...item,
    image: item.image ? `${base}${item.image.startsWith('/') ? item.image.slice(1) : item.image}` : item.image
  }));
  return acc;
}, {});

