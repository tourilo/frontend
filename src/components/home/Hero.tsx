
import React from 'react';
import {Button} from "antd";
import Image from "next/image";


const Hero: React.FC = () => {

    return (
        <section className="py-10 flex justify-between">
            <div className="flex-1">
                <div className="w-30 p-3 flex flex-col items-center justify-center shadow-[0_12px_30px_rgba(0,110,220,0.1)] rounded">
                    <span className="text-main-blue text-2xl font-[700]">+500</span>
                    <span className="font-[700]">تور متنوع</span>
                </div>
                <div className="w-50 p-2 flex flex-col items-center justify-center shadow-[0_12px_30px_rgba(0,110,220,0.1)] rounded">
                    <h3 className="text-[0.9rem]">
                        مبتنی بر <span className="bg-[linear-gradient(87.53deg,_#5701AD_10.97%,_#006EDC_51.68%)] bg-clip-text text-transparent">هوش منصوعی</span>
                    </h3>
                </div>
            </div>

            <div className="flex-[1.3] flex flex-col items-center gap-10">
                <div className="">
                    <h2 className="font-modam font-black text-3xl">
                        هر سفر، فرصتی‌ که <span className="text-main-blue">خودت</span> رو پیدا کنی
                        <br/>
                        بیا تا با هم مسیرهای تازه را زندگی کنیم
                    </h2>
                </div>
                <div className="w-100 p-2 flex items-center justify-around 	shadow-[0_12px_30px_rgba(0,110,220,0.1)] rounded">
                    <h3 className="font-modam font-bold">
                        دوست داری بدونی چه سفری مناسبته؟
                    </h3>
                    <Button type="primary">
                        شروع کن
                    </Button>
                </div>
            </div>

            <div className="flex-1 relative">
                <div className="gap-2 py-3 px-2 w-50 flex flex-col items-center justify-center shadow-[0_12px_30px_rgba(0,110,220,0.1)] rounded">
                    <Image src="/people.png" width="80" height="10" alt="people"/>
                    <span className="text-[0.9rem] font-[500] font-[400]">
                       بیش از ۵ هزار تجربه‌کننده
                    </span>
                </div>
            </div>
        </section>
    );
};

export default Hero;
