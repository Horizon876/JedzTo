import { gql } from '@apollo/client'

export const User = `
query Users {
  users {
    _id
   email
 }
}`

export const GET_REVIEWS_BY_RESTAURANT = gql`
  query GetReviewsByRestaurant($restaurant: String!) {
    reviewsByRestaurant(restaurant: $restaurant) {
      reviews {
        _id
        rating
        description
        isActive
        createdAt
        updatedAt
        source
        relativeTime
        order {
          _id
          user {
            _id
            name
            email
          }
        }
        restaurant {
          _id
          name
        }
      }
      ratings
      total
    }
  }
`

export const GET_USER_SUPPORT_TICKETS = gql`
  query GetSingleUserSupportTickets($input: SingleUserSupportTicketsInput!) {
    getSingleUserSupportTickets(input: $input) {
      tickets {
        _id
        title
        description
        status
        category
        orderId
        otherDetails
        createdAt
        updatedAt
        user {
          _id
          name
          email
        }
      }
      docsCount
      totalPages
      currentPage
    }
  }
`

export const GET_SINGLE_SUPPORT_TICKET = gql`
  query GetSingleSupportTicket($ticketId: ID!) {
    getSingleSupportTicket(ticketId: $ticketId) {
      _id
      title
      description
      status
      category
      orderId
      otherDetails
      createdAt
      updatedAt
      user {
        _id
        name
        email
        phone
      }
    }
  }
`

export const GET_TICKET_MESSAGES = gql`
  query GetTicketMessages($input: TicketMessagesInput!) {
    getTicketMessages(input: $input) {
      messages {
        _id
        content
        senderType
        isRead
        createdAt
        updatedAt
      }
      ticket {
        _id
        title
        status
        user {
          _id
          name
        }
      }
      page
      totalPages
      docsCount
    }
  }
`
export const restaurantFragment = gql`
  fragment RestaurantFields on Restaurant {
    _id
    orderId
    orderPrefix
    name
    image
    address
    location {
      coordinates
    }
    categories {
      _id
      title
      foods {
        _id
        title
        description
        subCategory
        ingredients
        variations {
          _id
          title
          price
          discounted
          addons
        }
        image
        isActive
        createdAt
        updatedAt
      }
      createdAt
      updatedAt
    }
    options {
      _id
      title
      description
      price
    }
    addons {
      _id
      options
      title
      description
      quantityMinimum
      quantityMaximum
    }
    reviewData {
      reviews {
        _id
        order {
          _id
          orderId
          restaurant {
            _id
            name
            image
            address
            slug
          }
          deliveryAddress {
            deliveryAddress
            details
            label
          }
          items {
            _id
            title
            food
            description
            image
            quantity
            variation {
              _id
              title
              price
              discounted
            }
            addons {
              _id
              options {
                _id
                title
                description
                price
              }
              title
              description
              quantityMinimum
              quantityMaximum
            }
            specialInstructions
            isActive
            createdAt
            updatedAt
          }
          user {
            _id
            name
            phone
            phoneIsVerified
            email
            emailIsVerified
            isActive
            isOrderNotification
            isOfferNotification
            createdAt
            updatedAt
            addresses {
              _id
              deliveryAddress
              details
              label
              selected
            }
            notificationToken
            favourite
            userType
          }
          paymentMethod
          paidAmount
          orderAmount
          status
          paymentStatus
          orderStatus
          reason
          isActive
          createdAt
          updatedAt
          deliveryCharges
          tipping
          taxationAmount
          rider {
            _id
            name
            email
            username
            phone
            image
            available
            isActive
            createdAt
            updatedAt
            accountNumber
            currentWalletAmount
            totalWalletAmount
            withdrawnWalletAmount
          }
          review {
            _id
            rating
            description
            isActive
            createdAt
            updatedAt
          }
          completionTime
          orderDate
          expectedTime
          preparationTime
          isPickedUp
          acceptedAt
          pickedAt
          deliveredAt
          cancelledAt
          assignedAt
          isRinged
          isRiderRinged
        }
        restaurant {
          _id
          orderId
          orderPrefix
          name
          image
          address
          username
          deliveryTime
          pickupTime
          defaultEta
          currentEta
          minimumOrder
          sections
          rating
          isActive
          isAvailable
    isBusy
          slug
          stripeDetailsSubmitted
          tax
          notificationToken
          enableNotification
          shopType
        }
        rating
        description
        isActive
        createdAt
        updatedAt
      }
      ratings
      total
    }
    zone {
      _id
      title
      tax
      description
      location {
        coordinates
      }
      isActive
    }
    username
    deliveryTime
    pickupTime
    defaultEta
    currentEta
    minimumOrder
    sections
    rating
    isActive
    isAvailable
    isBusy
    pausedUntil
    isSuspended
    holidayExceptions {
      date
      closed
      label
    }
    openingTimes {
      day
      times {
        startTime
        endTime
      }
    }
    slug
    stripeDetailsSubmitted
    owner {
      _id
      email
    }
    deliveryBounds {
      coordinates
    }
    tax
    notificationToken
    enableNotification
    shopType
  }
`
// The Discovery carousel endpoints (recentOrder/mostOrdered/topRatedVendors
// Preview) return the `RestaurantCarouselPreview` type — a leaner type than
// `RestaurantPreview` (no freeDelivery/acceptVouchers/rating/address/etc.), so
// the fragment MUST be `on RestaurantCarouselPreview` or the server rejects it
// with GRAPHQL_VALIDATION_FAILED. Only the fields the carousel cards render are
// selected. Consumers: MainRestaurantCard -> NewRestaurantCard + isOpen(), and
// TopBrands. Detail screens re-fetch full data by _id, so params are just
// placeholders.
export const restaurantCarouselPreviewFragment = gql`
  fragment RestaurantCarouselPreviewFields on RestaurantCarouselPreview {
    _id
    name
    image
    logo
    deliveryTime
    pickupTime
    defaultEta
    currentEta
    minimumOrder
    tax
    isAvailable
    isBusy
    shopType
    tags
    reviewCount
    reviewAverage
    deliveryFee
    deliveryAreaName
    location {
      coordinates
    }
    openingTimes {
      day
      times {
        startTime
        endTime
      }
    }
  }
`

export const profile = `
        query{
          profile{
            _id
            name
            phone
            phoneIsVerified
            email
            emailIsVerified
            notificationToken
            isActive
            isOrderNotification
            isOfferNotification
            addresses{
              _id
              label
              deliveryAddress
              details
              location{coordinates}
              selected
            }
            favourite
          }
        }`

export const cities = `query GetCountryByIso($iso: String!) {
  getCountryByIso(iso: $iso) {
    cities {
      id
      name
      latitude
      longitude
    }
  }
}`

export const order = `query Order($id:String!){
  order(id:$id){
    _id
    orderId
    deliveryAddress{
      location{coordinates}
      deliveryAddress
      details
      label
      id
    }
    restaurant{
      _id
      name
      image
      address
      location{coordinates}
    }
    items{
      title
      food
      description
      image
      quantity
      variation{
        title
        price
        discounted
      }
      addons{
        title
        options{
          title
          description
          price
        }
      }
    }
    user{
      _id
      name
      email
    }
    paymentMethod
    orderAmount
    orderDate
    expectedTime
    preparationEtaMinutes
    deliveryEtaMinutes
    acceptedEtaMinutes
    deliveryExpectedTime
    isPickedUp
    deliveryCharges
    acceptedAt
    pickedAt
    deliveredAt
    cancelledAt
    assignedAt
  }
}
`

export const myOrders = `query Orders($offset:Int){
  orders(offset:$offset){
    _id
    orderId
      id
    restaurant{
      _id
      name
      image
      address
      location{coordinates}
    }
    deliveryAddress{
      location{coordinates}
      deliveryAddress
      id
    }
    items{
      _id
      id
      title
      food
      description
      quantity
      image
      variation{
        _id
        id
        title
        price
        discounted
      }
      addons{
        _id
        id
        options{
          _id
          id
          title
          description
          price
        }
        title
        description
        quantityMinimum
        quantityMaximum
      }
    }
    user{
      _id
      name
      phone
    }
    rider{
      _id
      name
      phone
    }
    review{
      _id
      rating
    }
    paymentMethod
    paidAmount
    orderAmount
    orderStatus
    paymentStatus
    tipping
    taxationAmount
    createdAt
    completionTime
    preparationTime
    orderDate
    expectedTime
    preparationEtaMinutes
    deliveryEtaMinutes
    acceptedEtaMinutes
    deliveryExpectedTime
    isPickedUp
    deliveryCharges
    acceptedAt
    pickedAt
    deliveredAt
    cancelledAt
    assignedAt
    instructions
    discountAmount
  }
}
`

// Split active/past order queries mirroring the customer web app. The server
// splits orders by status (active vs completed/cancelled) and paginates with
// page/limit/offset, which is lighter and more reliable than the single
// unbounded `orders` query. Field selection matches `myOrders` (incl.
// discountAmount) so every screen keeps working.
const ordersFieldsBody = `
    _id
    orderId
    id
    restaurant{
      _id
      name
      image
      address
      location{coordinates}
    }
    deliveryAddress{
      location{coordinates}
      deliveryAddress
      id
    }
    items{
      _id
      id
      title
      food
      description
      quantity
      image
      variation{
        _id
        id
        title
        price
        discounted
      }
      addons{
        _id
        id
        options{
          _id
          id
          title
          description
          price
        }
        title
        description
        quantityMinimum
        quantityMaximum
      }
    }
    user{
      _id
      name
      phone
    }
    rider{
      _id
      name
      phone
    }
    review{
      _id
      rating
    }
    paymentMethod
    paidAmount
    orderAmount
    orderStatus
    paymentStatus
    tipping
    taxationAmount
    createdAt
    completionTime
    preparationTime
    orderDate
    expectedTime
    preparationEtaMinutes
    deliveryEtaMinutes
    acceptedEtaMinutes
    deliveryExpectedTime
    isPickedUp
    deliveryCharges
    acceptedAt
    pickedAt
    deliveredAt
    cancelledAt
    assignedAt
    instructions
    discountAmount
`

export const getUsersActiveOrders = `query GetUsersActiveOrders($page:Int!,$limit:Int!,$offset:Int!){
  getUsersActiveOrders(page:$page,limit:$limit,offset:$offset){${ordersFieldsBody}}
}
`

export const getUsersPastOrders = `query GetUsersPastOrders($page:Int!,$limit:Int!,$offset:Int!){
  getUsersPastOrders(page:$page,limit:$limit,offset:$offset){${ordersFieldsBody}}
}
`

export const getConfiguration = `query Configuration{
  configuration{
    _id
    currency
    currencySymbol
    deliveryRate
    twilioEnabled
    appAmplitudeApiKey
    customerAppSentryUrl 
    termsAndConditions 
    privacyPolicy
    testOtp 
    skipMobileVerification
    skipEmailVerification
    costType
    publishableKey
    secretKey
  }
}`

export const restaurantList = `query Restaurants($latitude:Float,$longitude:Float,$shopType:String){
  nearByRestaurants(latitude:$latitude,longitude:$longitude,shopType:$shopType){
    offers{
      _id
      name
      tag
      restaurants
    }
    sections{
      _id
      name
      restaurants
    }
    restaurants{
      _id
      orderId
      orderPrefix
      name
      image
      address
      location{coordinates}
      deliveryTime
      pickupTime
      defaultEta
      currentEta
      minimumOrder
      tax
      shopType
      distanceWithCurrentLocation @client
      freeDelivery
      acceptVouchers
      cuisines
      reviewData{
          total
          ratings
          reviews{
            _id
            order{
              _id
              user{
                _id
                name
                email
              }
            }
            rating
            description
            createdAt
          }
      }
      categories{
        _id
        title
        foods{
          _id
          title
          image
          description
          subCategory
          ingredients
          variations{
            _id
            title
            price
            discounted
            addons
          }
        }
      }
      options{
        _id
        title
        description
        price
      }
      addons{
        _id
        options
        title
        description
        quantityMinimum
        quantityMaximum
      }
      rating
      isAvailable
    isBusy
      openingTimes{
      day
      times{
        startTime
        endTime
      }
    }
  }
}
}`
export const restaurantListPreview = `query Restaurants($latitude:Float,$longitude:Float,$shopType:String,$page:Int,$limit:Int){
  nearByRestaurantsPreview(latitude:$latitude,longitude:$longitude,shopType:$shopType,page:$page,limit:$limit){
    offers{
      _id
      name
      tag
      restaurants
    }
    sections{
      _id
      name
      restaurants
    }
    restaurants{
      _id
      name
      image
      logo
      deliveryTime
      pickupTime
      defaultEta
      currentEta
      minimumOrder
      isAvailable
    isBusy
      tax
      shopType
      cuisines
      tags
      reviewCount
      reviewAverage
      distanceWithCurrentLocation @client
      freeDelivery
      acceptVouchers
      deliveryFee
      deliveryAreaName
      address
      location{coordinates}
      openingTimes{
        day
        times {
          startTime
          endTime
        }
      }
    }
}
}`
export const topRatedVendorsInfo = gql`
  ${restaurantCarouselPreviewFragment}
  query TopRatedVendors($latitude: Float!, $longitude: Float!) {
    topRatedVendorsPreview(latitude: $latitude, longitude: $longitude) {
      ...RestaurantCarouselPreviewFields
    }
  }
`

export const topRatedVendorsInfoPreview = `query TopRatedVendors($latitude: Float!, $longitude: Float!) {
  topRatedVendors(latitude: $latitude, longitude: $longitude) {
    _id
    name
    image
    deliveryTime
    pickupTime
    defaultEta
    currentEta
    tax
    shopType
    reviewData{
        total
        ratings
        reviews{
          _id
          rating
        }
    }
    categories{
      _id
      title
    }
  }
}`

export const restaurant = `query Restaurant($id:String,$latitude:Float,$longitude:Float){
  restaurant(id:$id,latitude:$latitude,longitude:$longitude){
    _id
    orderId
    orderPrefix
    name
    image
    logo
    address
    location{coordinates}
    deliveryTime
    pickupTime
    defaultEta
    currentEta
    minimumOrder
    tax
    reviewCount
    reviewData{
      total
      ratings
    }
    categories{
      _id
      title
      foods{
        _id
        title
        image
        subCategory
        description
        ingredients
        isOutOfStock
        is18Plus
        variations{
          _id
          title
          price
          discounted
          addons

        }
      }
    }
    options{
      _id
      title
      description
      price
    }
    addons{
      _id
      options
      title
      description
      quantityMinimum
      quantityMaximum
      
    }
    zone{
      _id
      title
      tax
    }
    rating
    isAvailable
    isBusy
    pausedUntil
    isSuspended
    holidayExceptions {
      date
      closed
      label
    }
    openingTimes{
      day
      times{
        startTime
        endTime
      }
    }
    phone
    restaurantUrl
    cuisines
    stripeDetailsSubmitted
    shopType
    bussinessDetails {
      accountName
      bussinessRegNo
      companyRegNo
    }
  }
}`

export const getCuisines = `query Cuisines{
  cuisines {
    _id
    name
    description
    image
    shopType
  }
}`

export const getTasteCategories = `query TasteCategories {
  tasteCategories {
    _id
    name
    image
    imageContain
    shopType
    sortOrder
    isActive
  }
}`

export const rider = `query Rider($id:String){
  rider(id:$id){
    _id
    location {coordinates}
  }
}`

export const getTaxation = `query Taxes{
  taxes {
    _id
    taxationCharges
    enabled
    }
  }`

export const getTipping = `query Tips{
    tips {
      _id
      tipVariations
      enabled
    }
  }`

export const FavouriteRestaurant = `query UserFavourite ($latitude:Float,$longitude:Float){
    userFavourite(latitude:$latitude,longitude:$longitude) {
      _id
      name
      image
      logo
      deliveryTime
      pickupTime
      defaultEta
      currentEta
      minimumOrder
      isAvailable
    isBusy
      tax
      shopType
      cuisines
      tags
      reviewCount
      reviewAverage
      freeDelivery
      acceptVouchers
      deliveryFee
      deliveryAreaName
      address
      location{coordinates}
      openingTimes{
        day
        times{
          startTime
          endTime
        }
      }
     }
  }`

export const orderFragment = `fragment NewOrder on Order {
  _id
  orderId
  restaurant{
    _id
    name
    image
    address
    location{coordinates}
  }
  deliveryAddress{
    location{coordinates}
    deliveryAddress
    id
  }
  items{
    _id
    title
    food
    description
    quantity
    variation{
      _id
      title
      price
      discounted
    }
    addons{
      _id
      options{
        _id
        title
        description
        price
      }
      title
      description
      quantityMinimum
      quantityMaximum
    }
  }
  user{
    _id
    name
    phone
  }
  rider{
    _id
    name
  }
  review{
    _id
  }
  paymentMethod
  paidAmount
  orderAmount
  orderStatus
  orderDate
  expectedTime
  preparationEtaMinutes
  deliveryEtaMinutes
  acceptedEtaMinutes
  deliveryExpectedTime
  isPickedUp
  tipping
  taxationAmount
  createdAt
  completionTime
  preparationTime
  deliveryCharges
  acceptedAt
  pickedAt
  deliveredAt
  cancelledAt
  assignedAt
}`

// TODO: Check why the url is null
export const fetchCategoryDetailsByStore = `query fetchCategoryDetailsByStoreIdForMobile($storeId: String!)  {
  fetchCategoryDetailsByStoreIdForMobile(storeId: $storeId) {
      id
      category_name
      url
      food_id
  }
}`

export const popularFoodItems = `query popularFoodItems($restaurantId: String!) {
  popularFoodItems(restaurantId: $restaurantId) {
    _id
    title
    description 
    image
    subCategory
    ingredients
    isActive
    createdAt
    isOutOfStock
    is18Plus
    variations {
    _id
    title 
    price 
    discounted
    addons
    isOutOfStock
    }
  }
}`

export const chat = `query Chat($order: ID!) {
  chat(order: $order) {
    id
    message
    image
    user {
      id
      name
    }
    createdAt
  }
}`

export const recentOrderRestaurantsQuery = gql`
  ${restaurantCarouselPreviewFragment}
  query GetRecentOrderRestaurants($latitude: Float!, $longitude: Float!) {
    recentOrderRestaurantsPreview(latitude: $latitude, longitude: $longitude) {
      ...RestaurantCarouselPreviewFields
    }
  }
`

export const recentOrderRestaurantsPreviewQuery = gql`
  query GetRecentOrderRestaurants($latitude: Float!, $longitude: Float!) {
    recentOrderRestaurants(latitude: $latitude, longitude: $longitude) {
      _id
      name
      image
      deliveryTime
      pickupTime
      defaultEta
      currentEta
      tax
      shopType
      reviewData {
        total
        ratings
        reviews {
          _id
          rating
        }
      }
      categories {
        _id
        title
      }
    }
  }
`

export const mostOrderedRestaurantsQuery = gql`
  ${restaurantCarouselPreviewFragment}
  query GetMostOrderedRestaurants($latitude: Float!, $longitude: Float!, $shopType: String, $page: Int, $limit: Int) {
    mostOrderedRestaurantsPreview(latitude: $latitude, longitude: $longitude, shopType: $shopType, page: $page, limit: $limit) {
      ...RestaurantCarouselPreviewFields
    }
  }
`

export const mostOrderedRestaurantsPreviewQuery = gql`
  query GetMostOrderedRestaurants($latitude: Float!, $longitude: Float!) {
    mostOrderedRestaurants(latitude: $latitude, longitude: $longitude) {
      _id
      name
      image
      deliveryTime
      pickupTime
      defaultEta
      currentEta
      tax
      shopType
      reviewData {
        total
        ratings
        reviews {
          _id
          rating
        }
      }
      categories {
        _id
        title
      }
    }
  }
`

export const relatedItems = `query RelatedItems($itemId: String!, $restaurantId: String!) {
  relatedItems(itemId: $itemId, restaurantId: $restaurantId)
}`

export const food = `fragment FoodItem on Food{
  _id
  title
  image
  description
  subCategory
  ingredients
  variations{
    _id
    title
    price
    discounted
    addons

  }
}
`

export const popularItems = `query PopularItems($restaurantId: String!) {
  popularItems(restaurantId: $restaurantId) {
    id
    count
  }
}
`

export const getBanners = `query Banners{
  banners {
    _id
    title
    description
    action
    screen
    file
    parameters
  }
}`

export const getZones = `query Zones{
  zones{
  _id
  title
  description
  location{coordinates}
  isActive
  }
}`

// Whether a restaurant delivers to the customer's address, and for how much.
// The fee comes from the delivery area the vendor configured, not from a
// distance calculation.
export const deliveryQuote = `query DeliveryQuote($restaurantId:ID!,$latitude:Float!,$longitude:Float!){
  deliveryQuote(restaurantId:$restaurantId,latitude:$latitude,longitude:$longitude){
    available
    fee
    minOrder
    areaName
  }
}`

export const versions = `query {
  getVersions {
    customerAppVersion
    riderAppVersion
    restaurantAppVersion
  }
}`

// Version
export const getVersions = `
query GetVersions {
  getVersions {
    customerAppVersion {
        android
        ios
    }
  }
}
`

export const GET_SUB_CATEGORIES = gql`
  query subCategories {
    subCategories {
      _id
      title
      parentCategoryId
    }
  }
`

export const GET_SUB_CATEGORIES_BY_PARENT_ID = gql`
  query subCategoriesByParentId($parentCategoryId: String!) {
    subCategoriesByParentId(parentCategoryId: $parentCategoryId) {
      _id
      title
      parentCategoryId
    }
  }
`
export const FetchAllShopTypes = gql`
  query FetchAllShopTypes {
    fetchAllShopTypes {
      data {
        _id
        image
        name
        slug
      }
    }
  }
`

// export const RestaurantCuisines = `query NearByRestaurantsCuisines {
//     nearByRestaurantsCuisines(
//        latitude: $latitude
//     longitude:$longitude 
//     shopType: $shopType
//     ) {
//         _id
//         name
//         description
//         image
//         shopType
//     }
// }`


export const RestaurantCuisines = `
query NearByRestaurantsCuisines(
  $latitude: Float!
  $longitude: Float!
  $shopType: String!
) {
  nearByRestaurantsCuisines(
    latitude: $latitude
    longitude: $longitude
    shopType: $shopType
  ) {
    _id
    name
    description
    image
    shopType
  }
}
`;
