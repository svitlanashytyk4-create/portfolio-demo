import { ContactForm } from "@/app/(site)/[lang]/_home/ContactForm";
import { BranchPair, Rule, Star } from "@/app/(site)/[lang]/_home/decor";
import { Accent } from "@/i18n/Accent";
import { getDictionary, getLocale } from "@/i18n/server";

/*
 * Сторінка /contact, секція 3: та сама форма заявки, що й на головній (#contacts), без змін.
 * Розкладка: до 1024 px одна колонка; від 1024 px заголовок ліворуч (під ним дві гілочки тонкою лінією, без анімації; до 1024 px вони менші, праворуч від заголовка), форма праворуч.
 */

export async function ContactFormSection() {
  const locale = await getLocale();
  const t = await getDictionary();
  return (
    <section id="contact-form" aria-labelledby="contact-form-title" className="mt-section">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* isolate: гілочки з -z-10 лягають за текст, але над фоном сторінки. */}
        <div className="relative isolate flex flex-col lg:col-span-5">
          <div data-reveal="mark" className="flex items-center gap-2">
            <Rule width={81} strokeWidth={2} />
            <Star />
          </div>
          <h2 data-reveal="title" id="contact-form-title" className="mt-4 text-display-sm">
            <Accent text={t.contact.form.title} />
          </h2>
          {/* Дві гілочки тонкою лінією: до 1024 px ледь помітним фоном праворуч від заголовка, від 1024 px — більші, під заголовком. */}
          <BranchPair className="absolute -top-8 right-0 -z-10 w-1/3 opacity-20 sm:w-1/5 lg:relative lg:top-auto lg:right-auto lg:z-auto lg:mt-8 lg:w-1/2 lg:opacity-100" />
        </div>
        <div className="lg:col-span-7">
          <ContactForm locale={locale} copy={t.form} />
        </div>
      </div>
    </section>
  );
}
