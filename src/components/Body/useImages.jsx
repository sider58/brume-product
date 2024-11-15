import mainImageRoot from '../../assets/images/eytys_titan-wool-black-pack-desktop-p.jpg';
import image2 from '../../assets/images/eytys_titan-wool-black-f-02.jpg'
import image3 from '../../assets/images/eytys_titan-wool-black-f-03.jpg'
import image4 from '../../assets/images/eytys_titan-wool-black-f-04.jpg'
import image5 from '../../assets/images/eytys_titan-wool-black-m-02.jpg'
import image6 from '../../assets/images/eytys_titan-wool-black-m-03.jpg'
import image7 from '../../assets/images/eytys_titan-wool-black-m-04.jpg'
import suggestion1 from '../../assets/images/1321064_MUST_1_85bd9a2b-f003-4dcf-b9c5-3eb2f767b6a2_720x.jpg'
import suggestion2 from '../../assets/images/FEM__LOOK_TS035_FRONT_4d73d590-6154-4143-a62b-21fe41365a73_1600x.jpg'
import suggestion3 from '../../assets/images/nike-air-span-ii-se-aq3120-003.jpg'
import suggestion4 from '../../assets/images/PLSRS_FA21_0124_370x.png'


function useImages() {

    const carouselImgRoot = [
        {id: 1, src: image2},
        {id: 2, src: image3},
        {id: 3, src: image4},
        {id: 4, src: image5},
        {id: 5, src: image6},
        {id: 6, src: image7}
    ]   

    const suggestionsImgRoot = [
        {id: 1, src: suggestion1},
        {id: 2, src: suggestion2},
        {id: 3, src: suggestion3},
        {id: 4, src: suggestion4}
    ]

    return {
        mainImageRoot,
        carouselImgRoot,
        suggestionsImgRoot
    }
}

export default useImages