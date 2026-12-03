export function christmasMarketHref(city: string): string | undefined {
  switch (city) {
    case "Oslo": return "/christmas-markets/oslo";
    case "Copenhagen": return "/christmas-markets/copenhagen";
    case "Colmar": return "/christmas-markets/colmar";
    case "Ribeauvillé": return "/christmas-markets/ribeauville";
    case "Kaysersberg": return "/christmas-markets/kaysersberg";
    case "Riquewihr": return "/christmas-markets/riquewihr";
    case "Strasbourg": return "/christmas-markets/strasbourg";
    case "Basel": return "/christmas-markets/basel";
    case "Nuremberg": return "/christmas-markets/nuremberg";
    case "Freiburg": return "/christmas-markets/freiburg";
    default: return undefined;
  }
}
