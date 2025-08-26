export class ArticleWindow {
   imgPath: string;
   altImgText: string;
   title: string;
   date: Date;
   text: string;

   constructor(imgPath: string, altImgText: string, title: string, date: Date, text: string,) {
    this.imgPath = imgPath, 
    this.altImgText = altImgText,
    this.title = title, this.date = date, this.text = text;
}
}