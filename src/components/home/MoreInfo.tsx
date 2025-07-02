
import React from 'react';
import Image from "next/image";
import {Button} from "antd";


const MoreInfo: React.FC = () => {

    return (
        <section className="mt-4 md:mt-16 px-10 md:px-20 py-10 flex flex-col-reverse md:flex-row items-center justify-center gap-10">
            <div className="flex-1 justify-center items-center">
                <h2 className="mb-5 font-modam font-bold text-2xl">با <span className="text-main-blue">توریلو</span>، سفرت درست همونجوریه که باید باشه!</h2>
                <p className="!text-main-gray">
                    ما توی  <strong>توریلو</strong> یه کار خیلی ساده اما فوق‌العاده انجام می‌دیم: کمک می‌کنیم تو دقیقاً همون سفری بری که بهت میاد!
                    <br/>
                    اینجا خبری از تورهای از پیش‌تعیین‌شده و انتخاب‌های محدود نیست. ما با چند تا سوال ساده ولی هوشمندانه، <strong>علایق، بودجه، سبک سفر و شرایط خاص</strong> خودت رو درمیاریم و بر اساسش یه <strong>تور کاملاً شخصی‌سازی‌شده</strong> برات می‌چینیم. یعنی سفری که واقعاً مال خودته — نه یه نسخه‌ی عمومی که به همه پیشنهاد می‌دن.
                    <br/>
                    می‌خوای سفر آروم و طبیعت‌گردی بری یا دنبال هیجان و ماجراجویی هستی؟ ترجیح می‌دی هتل لوکس باشی یا تجربه‌ی بوم‌گردی برات جذاب‌تره؟ ما دقیقاً می‌فهمیم چی می‌خوای و همونو برات فراهم می‌کنیم.
                    <br/>
                    توریلو برای اون‌هایی‌ـه که می‌خوان متفاوت سفر کنن، دقیق، آسون و با خیال راحت.
                </p>
                <div>
                    <Button type="primary" className="w-full md:w-30 mt-5 !py-5 !px-7 !font-bold">
                        شروع کن
                    </Button>
                </div>
            </div>
            <div className="flex-1 flex justify-end items-center">
                <Image src="/infoImage.png" width="500" height="200" alt="مردی که دست های خود را باز کرد"/>
            </div>
        </section>
    );
};

export default MoreInfo;
