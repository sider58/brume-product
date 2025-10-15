import { handleSelectClick, handleSizeClick } from "../handlers/handler";
import { Root, ColorBlock, SelectProduct, SizeButton, ButtonAddArticle } from "./InfosComponents";
import { allSizes } from "@components/shared/tools";

// Composant principal pour afficher les infos de l'article (catégorie, marque, titre, prix, couleur, quantité, tailles, boutons).
const BlockArticle = ({
  root,
  brand,
  title,
  price,
  color,
  selectToggle,
  setSelectToggle,
  articleQuantity,
  setArticleQuantity,
  handleSelectClick,
  sizeClicked,
  setSizeClicked,
  handleSizeClick
}) => (
  <div className="pp-p_infos">
    {/* Liens de catégorie */}
    <Root link={root} />

    {/* Marque, titre et prix */}
    <div className="pp-mip">
      <a href="#">{brand}</a>
      <p>{title}</p>
      <p>{price}</p>
    </div>

    {/* Couleur et sélecteur de quantité */}
    <div className="pp-c_s">
      <ColorBlock color={color} />
      <SelectProduct
        selectToggle={selectToggle}
        setSelectToggle={setSelectToggle}
        articleQuantity={articleQuantity}
        handler={handleSelectClick}
        setArticleQuantity={setArticleQuantity}
      />
    </div>

    {/* Sélecteur de tailles */}
    <div className="pp-size">
      {allSizes.map(size => (
        <SizeButton
          key={size.className}
          className={size.className}
          sizeClicked={sizeClicked}
          setSizeClicked={setSizeClicked}
          handler={handleSizeClick}
        >
          {size.children}
        </SizeButton>
      ))}
    </div>

    {/* Boutons d'action (wishlist, panier) */}
    <div className="pp-i-buttons">
      <ButtonAddArticle className="btn-wishlist trigger-popup" type="wishlist" />
      <ButtonAddArticle className="btn-card trigger-popup" type="card" />
    </div>
  </div>
);

export default BlockArticle;