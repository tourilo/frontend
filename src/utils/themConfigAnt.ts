import type { ThemeConfig } from 'antd';


const theme: ThemeConfig = {
    token: {
        fontFamily: `var(--font-iranyekanx), var(--font-roboto-condensed), sans-serif`,
        fontSize: 13,
        colorPrimary: '#006EDC',
    },
    components:{
        Pagination: {
            itemBg:"#F7FAFD"
        },
    },
};

export default theme;