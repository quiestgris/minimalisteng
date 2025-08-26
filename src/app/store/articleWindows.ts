import { ArticleWindow } from "../models/articleWindow.model";

let articles = [
    new ArticleWindow("imgs/articles/featured-img-2-850x341.jpg",
        "New-York street",
        "Nothing Beats New York",
        new Date("2022-08-24"),
        `Etiam placerat velit vitae dui blandit 
        sollicitudin. 
        Vestibulum tincidunt sed dolor sit amet volutpat. 
        Nullam egestas sem at mollis sodales. 
        Nunc eget lacinia eros, ut tincidunt nunc. Quisque volutpat, enim id volutpat interdum, purus odio 
        euismod neque, sit amet faucibus justo dolor tincidunt dui. Nulla facilisi. Phasellus in tincidunt lacus, in gravida ipsum. Cras id…`,

    ),
    new ArticleWindow("imgs/articles/featured-img-3-1.png", "Person with laptop",
        "The Joys Of Being A Morning Person",
        new Date("2022-08-18"),
        `Etiam placerat velit vitae 
        dui blandit sollicitudin. Vestibulum tincidunt sed dolor sit amet 
        volutpat. Nullam egestas sem at mollis sodales. Nunc eget lacinia eros, 
        ut tincidunt nunc. Quisque volutpat, enim id volutpat interdum, purus odio euismod neque, 
        sit amet faucibus justo dolor tincidunt dui. Nulla facilisi. Phasellus in tincidunt lacus, in gravida ipsum. Cras id…`
    ),
    new ArticleWindow("imgs/articles/featured-img-3.png",
        "Home Office",
        "Getting What You Want",
        new Date("2022-08-09"),
        `Etiam placerat velit vitae dui blandit sollicitudin. 
        Vestibulum tincidunt sed dolor sit amet volutpat. 
        Nullam egestas sem at mollis sodales. 
        Nunc eget lacinia eros, ut tincidunt nunc. 
        Quisque volutpat, enim id volutpat interdum, purus odio euismod neque, 
        sit amet faucibus justo dolor tincidunt dui. Nulla facilisi. 
        Phasellus in tincidunt lacus, in gravida ipsum. Cras id…`
    )
];

export {articles};