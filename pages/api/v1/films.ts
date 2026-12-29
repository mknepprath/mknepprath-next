import fetch from "isomorphic-unfetch";
import { NextApiRequest, NextApiResponse } from "next";
import { setCacheControl } from "@lib/api";
import { htmlToPlainText, htmlToPlainTextWithLinks } from "@lib/html-text";
import xml2js from "xml2js";

const LETTERBOXD_RSS = `https://letterboxd.com/mknepprath/rss/`;

export default async (
  req: NextApiRequest,
  res: NextApiResponse
): Promise<void> => {
  const { max_results, min_rating } = req.query;
  const films: Film[] = [];
  await fetch(LETTERBOXD_RSS)
    .then((response) => response.text())
    .then((body) => {
      xml2js.parseString(body, function (error, response) {
        if (error) console.error(error);
        const filmList = response.rss.channel[0].item;
        for (let i = 0; i < filmList.length; i++) {
          const review = filmList[i].description[0].split(`</p>`);
          review.shift();
          const html = review.join(`</p>`);
          const text = htmlToPlainText(html);
          const linked = htmlToPlainTextWithLinks(html, filmList[i].link[0]);
          films.push({
            id: `l${filmList[i].guid[0]._.replace("letterboxd-list-", "")}`,
            image_url: filmList[i].description[0].split(`"`)[1],
            link: filmList[i].link[0],
            published_at: filmList[i].pubDate[0],
            rating: filmList[i]["letterboxd:memberRating"]?.[0],
            review: text,
            review_with_links: linked === text ? undefined : linked,
            rewatched: filmList[i]["letterboxd:rewatch"]?.[0] === "Yes",
            title: filmList[i]["letterboxd:filmTitle"]?.[0],
            year: filmList[i]["letterboxd:filmYear"]?.[0],
          });
        }
      });
    })
    .catch((error) => console.error(error));

  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json");
  if (process.env.NODE_ENV === "production")
    setCacheControl(res, 300, 600);
  res.end(
    JSON.stringify(
      films
        .filter(
          (film) =>
            +film.rating >= (min_rating ? parseInt(min_rating as string) : 3)
        )
        .slice(0, max_results ? parseInt(max_results as string) : 6)
    )
  );
};
