export const fetchProductsData = async (skus) => {
  // OBS!!!
  // Use this URL in development.
  // const SIMPLE_INFO_API = `/api/se/servicesv2/getSimpleProductsInfo?productCodes=${skus.join(",")}`

  // URLs used in production.
  const SIMPLE_INFO_API = `https://shop.samsung.com/se/servicesv2/getSimpleProductsInfo?productCodes=${skus.join(",")}`;
  const CARD_DETAIL_API = `https://searchapi.samsung.com/v6/front/b2c/product/card/detail/hybris?siteCode=se&modelList=${skus.join(",")}&saleSkuYN=N&onlyRequestSkuYN=Y`;

  try {
    // Fetch and store Simple Products Info and Product Card Detail.
    const [simpleInfoRes, cardDetailRes] = await Promise.allSettled([
      fetch(SIMPLE_INFO_API),
      fetch(CARD_DETAIL_API),
    ]);

    // Conditional check to prevent errors and parsing json.
    const simpleInfoData =
      simpleInfoRes.status === "fulfilled" && simpleInfoRes.value.ok
        ? (await simpleInfoRes.value.json()).productDatas
        : [];

    // Conditional check to prevent errors and parsing json.
    const cardDetailData =
      cardDetailRes.status === "fulfilled" && cardDetailRes.value.ok
        ? (await cardDetailRes.value.json()).response.resultData.productList
        : [];

    // Conditional check to prevent error if one or both of the data arrays are empty
    if (simpleInfoData.length < 1 && cardDetailData.length < 1) {
      // return empty array if true
      return [];
    } else {
      // Return array of merged data in a single object for each product separately, provided from the 2
      // different URLs.
      return skus.map((sku) => {
        const findSimple = simpleInfoData.find((p) => p.productCode === sku);
        const findDetail = cardDetailData.find((p) =>
          p.modelList?.some((m) => m.modelCode === sku)
        );
        return { ...findDetail, ...findSimple };
      });
    }
  } catch (error) {
    console.error("Fetch failed:", error);
    return [];
  }
};
