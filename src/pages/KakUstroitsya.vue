<template>
  <q-page class="page-bg">
    <div class="content-wrap">
      <h1 class="page-title">Как устроиться на Уралвагонзавод (УВЗ) в Нижнем Тагиле</h1>
      <p class="intro">
        Короткая инструкция для тех, кто ищет работу на УВЗ: куда обращаться, какие документы
        взять с собой и что предлагает завод. Актуальные вакансии цехов — на этом сайте,
        обновление каждый день.
      </p>

      <div class="card">
        <h2 class="card-h">1. Позвоните или приходите в отдел кадров</h2>
        <ul class="list">
          <li>Единый номер кадровой службы УВЗ: <a class="link" href="tel:+73435380000">8 (3435) 380-300</a></li>
          <li>Адрес отдела кадров: <b>Нижний Тагил, Восточное шоссе, 28</b> (кабинеты 9 и 15)</li>
          <li>Почта для резюме: <a class="link" href="mailto:hr@npk.uvz.ru">hr@npk.uvz.ru</a></li>
          <li>У каждого цеха есть свой телефон менеджера по персоналу — смотрите раздел
            <router-link to="/phones" class="link">«Телефоны цехов»</router-link></li>
        </ul>
        <p class="tip">
          Совет: перед визитом позвоните и уточните, открыта ли вакансия по вашей профессии —
          список актуальных вакансий есть в разделе <router-link to="/" class="link">«Вакансии»</router-link>.
        </p>
      </div>

      <div class="card">
        <h2 class="card-h">2. Документы для собеседования</h2>
        <ul class="list">
          <li>Паспорт</li>
          <li>СНИЛС</li>
          <li>Документы об образовании (диплом, аттестат)</li>
          <li>Удостоверения по профессии (если есть)</li>
          <li>Военный билет — для военнообязанных</li>
          <li>Трудовая книжка или выписка СТД-ПФР из электронной трудовой
            (оформляется на Госуслугах или в МФЦ)</li>
        </ul>
      </div>

      <div class="card">
        <h2 class="card-h">3. Что предлагает завод</h2>
        <ul class="list">
          <li>Официальное трудоустройство по ТК РФ, полный социальный пакет</li>
          <li>Дотация на питание, медобслуживание в медицинском центре завода</li>
          <li>Санаторно-курортное лечение и оздоровление в санаториях Уральского региона</li>
          <li>Иногородним — жильё, компенсация части расходов на переезд и аренду</li>
          <li>Бесплатное обучение рабочим профессиям в Центре подготовки персонала:
            стипендия во время учёбы и гарантированное трудоустройство после курсов</li>
          <li>Практика и целевое обучение для студентов</li>
        </ul>
      </div>

      <div class="card">
        <h2 class="card-h">4. Кому легче всего попасть</h2>
        <p class="text">
          Завод постоянно набирает станочников (токарь, фрезеровщик, шлифовщик, оператор станков с ПУ),
          слесарей, сварщиков, машинистов крана, а также инженеров и мастеров участков.
          Если опыта нет — старт через обучение в Центре подготовки персонала.
          Свежий список открытых профессий по цехам с зарплатами:
          <router-link to="/" class="link">раздел «Вакансии»</router-link>.
        </p>
      </div>

      <div class="card links-card">
        <h2 class="card-h">Разделы сайта</h2>
        <div class="chips">
          <router-link to="/" class="chip">Вакансии УВЗ</router-link>
          <router-link to="/phones" class="chip">Телефоны цехов</router-link>
          <router-link to="/deshife" class="chip">Дешифратор кодов профессий</router-link>
          <router-link to="/create" class="chip">Разместить вакансию</router-link>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script>
export default {
  name: 'PageKakUstroitsya',
  meta: {
    title: 'Как устроиться на УВЗ в Нижнем Тагиле — инструкция',
    meta: {
      description: {
        name: 'description',
        content: 'Как трудоустроиться на Уралвагонзавод: адрес отдела кадров (Восточное шоссе, 28), телефон 8 (3435) 380-300, документы для собеседования, жильё иногородним, бесплатное обучение с стипендией.'
      }
    }
  }
}
</script>

<style scoped>
.page-bg {
  background: #f4f6fa;
  padding-bottom: 40px;
}

.content-wrap {
  max-width: 760px;
  margin: 0 auto;
  padding: 24px 16px;
}

.page-title {
  font-size: 26px;
  font-weight: 800;
  color: #0f172a;
  line-height: 1.25;
  margin: 0 0 12px;
}

.intro {
  color: #475569;
  font-size: 15px;
  line-height: 1.6;
  margin: 0 0 20px;
}

.card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 18px 20px;
  margin-bottom: 14px;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}

.card-h {
  font-size: 17px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 10px;
}

.list {
  margin: 0;
  padding-left: 20px;
  color: #334155;
  font-size: 14.5px;
  line-height: 1.7;
}

.tip {
  margin: 12px 0 0;
  padding: 10px 14px;
  background: #eff6ff;
  border-left: 3px solid #2563eb;
  border-radius: 6px;
  color: #1e40af;
  font-size: 13.5px;
  line-height: 1.6;
}

.text {
  color: #334155;
  font-size: 14.5px;
  line-height: 1.7;
  margin: 0;
}

.link {
  color: #2563eb;
  text-decoration: none;
  font-weight: 600;
}

.link:hover {
  text-decoration: underline;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  display: inline-block;
  padding: 8px 14px;
  background: #e8f0fe;
  color: #1d4ed8;
  border-radius: 999px;
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none;
}

.chip:hover {
  background: #dbeafe;
}
</style>
