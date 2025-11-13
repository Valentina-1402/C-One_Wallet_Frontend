import { Item } from "./SidebarItem"
import navigationItems from "./navigation-items"

interface CategorizedNavBarItem {
  name: string
  items: Item[]
}
export const getParentPath = (path: string) => {
  const segments = path.split("/").filter(Boolean)
  if (segments.length >= 2) {
    return "/" + segments.slice(0, 2).join("/")
  }
  return "/admin"
}
export const checkRoutePathname = (url: string, pathname: string) => {
  const currentParentPath = getParentPath(pathname)
  return currentParentPath === url
}

export const showItemCategory = (category: string) => {
  if (category === "general") {
    return null
  } else {
    return category
  }
}

export const categorizedNavBarItem: CategorizedNavBarItem[] =
  navigationItems.reduce((acc: CategorizedNavBarItem[], curr) => {
    let newArr = acc.find((item) => item.name === curr.category)
    if (newArr) {
      newArr.items.push(curr)
    } else {
      acc.push({
        name: curr.category,
        items: [curr],
      })
    }

    return acc
  }, [])
