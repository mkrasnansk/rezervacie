import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// convert this date format | 2024-03-13T14:00:03Z | into timestamp
export const toTimestamp = (dateString) => new Date(dateString).getTime();

export function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export const cn = (...inputs) => {
  return twMerge(clsx(inputs));
};

export const mergeArrayOfObjects = (arr1, arr2, mergeBy) => {
  // this function merges two arrays together without duplicates
  // example usage :
  // const values = mergeArrayOfObjects(options, selectedoptions, 'Id');
  const map = new Map();

  arr1.forEach((obj) => {
    map.set(obj[mergeBy], obj);
  });
  arr2.forEach((obj) => {
    if (!map.has(obj[mergeBy])) {
      map.set(obj[mergeBy], obj);
    }
  });

  return Array.from(map.values());
};

export function zIndex(val) {
  return "z-[" + val + "]";
}

export const getSegmentTypeName = (id) => {
  let segmentName;
  switch (id) {
    case 1:
      segmentName = "transactions";
      break;
    case 2:
      segmentName = "seasonTickets";
      break;
    case 3:
      segmentName = "customers";
      break;
    case 4:
      segmentName = "events";
      break;
    case 5:
      segmentName = "cashless";
      break;
    default:
      segmentName = "customers";
      break;
  }
  return segmentName;
};

//check if object is empty
export function isEmptyObject(obj) {
  return Object.keys(obj).length === 0;
}

export const fetcher = (urls) => {
  if (Array.isArray(urls)) {
    urls = [urls];
    return Promise.all(
      urls.map((url) =>
        fetch(url, {
          method: "GET",
          next: { revalidate: 500 },
        }).then((r) => r.json())
      )
    );
  }

  return fetch(urls, {
    method: "GET",
    next: { revalidate: 500 },
  }).then((r) => r.json());
};

export const wait = (ms) => new Promise((res) => setTimeout(res, ms));

export const getBase64String = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
  });

export const getUniqueOptions = (data, column) => {
  if (!Array.isArray(data)) {
    return null;
  }

  const uniqueVals = new Set(
    data
      .map((obj) => obj[column])
      .filter((value) => value !== null && value !== undefined)
  );

  return Array.from(uniqueVals).map((u) => ({ value: u, label: u }));
};

export const transformLocaleString = (locale, cs, enGB, sk) => {
  switch (locale) {
    case "sk":
      return sk;
      break;
    case "cz":
      return cs;
      break;
    case "en":
      return enGB;
    default:
      cs;
  }
};

export const loadFile = async (fileExt) => {
  return new Promise((resolve, reject) => {
    const input = document.createElement("input");
    input.type = "file";
    if (fileExt) input.accept = `.${fileExt}`;

    input.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return false;
      const reader = new FileReader();
      reader.onload = (e) =>
        resolve({
          content: e.target.result,
          name: file.name.split(".")[0],
          type: file.type,
        });
      reader.readAsText(file);
    });

    input.click();
  });
};

export const validateEmail = (email) => {
  const re =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  const mail = email.toLowerCase();
  return re.test(mail);
};

export const calculatePercentage = (prev, current) => {
  if (isNaN(prev)) {
    return 100;
  }

  if (isNaN(current)) {
    return -100;
  }

  if (prev === 0 && current === 0) {
    return 0;
  }

  if (prev === 0 && current > 0) {
    return 100;
  }

  if (prev > 0 && current === 0) {
    return -100;
  }

  const percentage = (Math.abs(prev - current) / ((prev + current) / 2)) * 100;
  return Math.round(percentage * 100) / 100;
};

export const getInputTypeForSegmentDetail = (name) => {
  switch (name) {
    case "CommonText":
    case "FirstName":
    case "LastName":
    case "Address":
    case "Row":
    case "Seat":
      return "String";
    case "Seasons":
    case "ProductGroups":
    case "SeasonTicketSubProducts":
    case "Products":
    case "Categories":
    case "Tags":
    case "Cities":
    case "Sectors":
    case "ExcludedProductGroups":
      return "Select";
    case "NotAttendedCount":
    case "Gender":
    case "ProductCities":
      return "SelectSingle";
    case "TransactionDate":
    case "ExcludedTransactionDate":
    case "ShowTime":
      return "FromToDateValue";
    case "TicketsCount":
    case "ProductsCount":
    case "Age":
      return "FromToValue<int?>";
    case "TransactionTurnover":
    case "Turnover":
      return "FromToValue<currency>";
    case "IsAttended":
    case "IsReturned":
    case "IsDonated":
    case "IsLastChanceSold":
      return "Bool";
    case "ProductIdsOrShowTimeRange":
    case "ExcludedProductIdsOrShowTimeRange":
      return "SelectOrDateRange";
    default:
      return "error in getInputTypeForSegmentDetail function";
  }
};
