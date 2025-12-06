import Link from "next/link";
import articles from "../../../data/posts.json";
import "./style.scss";
import Image from "next/image";
import CityForm from "../../../../components/City/CityForm";
import Quiz from "../../../../components/quiz/quiz";

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const article = articles.find((article) => article.slug === slug);

  if (!article) {
    return {
      title: "Статья не найдена",
      description: "Статья не найдена",
    };
  }

  return {
    title: article.title,
    description: article.shortDescription,
    openGraph: {
      title: article.title,
      description: article.shortDescription,
      images: [
        {
          url: `/OG_tip.png`,
          width: 1920,
          height: 1080,
          alt: article.title,
        },
      ],
    },
    alternates: {
      canonical: `https://tipmestudio.ru/blog/${article.slug}`,
    },
  };
}
const ArticlePage = async ({ params }) => {
  const { slug } = await params;
  const article = articles.find((article) => article.slug === slug);

  if (!article) {
    return <div>Статья не найдена</div>;
  }

  return (
    <div className="article">
      <h1 className="article-title">{article.title}</h1>
      <p className="article-description">{article.description}</p>
      <Image
        className="article-image"
        src={`/blog/${article.image}`}
        width={1920}
        height={1080}
        alt={article.title}
      />
      <p
        className="article-text"
        dangerouslySetInnerHTML={{ __html: article.articleText }}
      />
      <div className="article-button">
        <Link href="/blog">
          <button>Все статьи</button>
        </Link>
      </div>
      <CityForm page={"Страница статьи"} />
    </div>
  );
};

export default ArticlePage;
