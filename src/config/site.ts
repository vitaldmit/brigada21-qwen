/**
 * ============================================================
 *  ЕДИНЫЙ ФАЙЛ НАСТРОЕК САЙТА — brigada21.ru
 *
 *  Все контакты и ссылки собраны в одном месте.
 *
 *  ЧТОБЫ ВКЛЮЧИТЬ TELEGRAM:
 *  впишите ссылку в поле telegramUrl, например:
 *      telegramUrl: "https://t.me/brigada21"
 *
 *  ЧТОБЫ ВКЛЮЧИТЬ MAX:
 *  впишите ссылку в поле maxUrl, например:
 *      maxUrl: "https://max.ru/u/brigada21"
 *
 *  Пока поле пустое, кнопка остаётся на сайте, но честно
 *  сообщает посетителю, что ссылка скоро появится.
 * ============================================================
 */
export const SITE = {
  name: "Строительная бригада",
  domain: "brigada21.ru",
  domainUrl: "https://brigada21.ru",
  phoneDisplay: "8 953 010-53-35",
  phoneHref: "tel:+79530105335",
  email: "info@brigada21.ru",
  /** Ссылка на Telegram. Оставьте пустой, пока ссылка не подтверждена. */
  telegramUrl: "",
  /** Ссылка на MAX. Оставьте пустой, пока ссылка не подтверждена. */
  maxUrl: "",
} as const;

export const hasTelegram = SITE.telegramUrl.trim().length > 0;
export const hasMax = SITE.maxUrl.trim().length > 0;

/** Фотографии сайта (иллюстрации направлений работ). */
export const IMAGES = {
  hero: "https://image.qwenlm.ai/generated-images/f7d215f9-e989-41ec-888e-e9e61861453f/_result.png",
  foundation:
    "https://image.qwenlm.ai/generated-images/f59681c8-2dad-4bcc-bd9a-42fb6af5a602/_result.png",
  gasbeton:
    "https://image.qwenlm.ai/generated-images/ba9bacca-78d8-4e17-b565-49bbe0f21c40/_result.png",
  brick: "https://image.qwenlm.ai/generated-images/be7ffcb7-b396-41c0-8336-3c5ec31ecf11/_result.png",
  roof: "https://image.qwenlm.ai/generated-images/9db6b70d-7742-47cd-8d16-4982e9baf353/_result.png",
  otdelka:
    "https://image.qwenlm.ai/generated-images/f522aa9d-b9c9-4b56-b1b8-fc8d40115651/_result.png",
  pristroika:
    "https://image.qwenlm.ai/generated-images/ef793fd7-eac2-4b86-9d7f-d77ece582aff/_result.png",
  dom: "https://image.qwenlm.ai/generated-images/4f1c770b-85bf-42a8-9ed0-082441c21fa2/_result.png",
  process:
    "https://image.qwenlm.ai/generated-images/7bcb41f7-8a71-410a-9a01-fa803e2ab016/_result.png",
} as const;
