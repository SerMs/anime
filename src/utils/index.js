/**
 * 截取文件后缀名
 * @param data [必传] 可传字符串或数组
 * @param keyName [选传] 若传入data为数组，可指定键值名称，默认documentName
 */
export function extNameCapture(data, keyName) {
  let extData = null;
  switch (typeof data) {
    case "string":
      let index = data.lastIndexOf(".");
      if (index !== -1) {
        extData = data.substring(index + 1, data.length);
      } else {
        extData = "";
      }
      break;
    case "object":
      extData = [...data];
      if (!keyName) {
        keyName = "documentName";
      }
      extData.forEach(item => {
        let index = item[keyName] ? item[keyName].lastIndexOf(".") : -1;
        if (index !== -1) {
          item.extName = item[keyName].substring(index + 1, item.length);
        }
      });
      break;
    default:
      extData = "";
      break;
  }
  return extData;
}

/**
 * @description 格式化时间
 * @param time
 * @param cFormat
 * @returns {string|null}
 */
export function parseTime(time, cFormat) {
	if(!time){
		return ''
	}
  if (arguments.length === 0) {
    return ''
  }
  const format = cFormat || '{y}-{m}-{d} {h}:{i}:{s}'
  let date
  if (typeof time === 'object') {
    date = time
  } else {
    if (typeof time === 'string' && /^[0-9]+$/.test(time)) {
      time = parseInt(time)
    }
    if (typeof time === 'number' && time.toString().length === 10) {
      time = time * 1000
    }
    date = new Date(time)
  }
  const formatObj = {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    i: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay(),
  }
  const time_str = format.replace(/{(y|m|d|h|i|s|a)+}/g, (result, key) => {
    let value = formatObj[key]
    if (key === 'a') {
      return ['日', '一', '二', '三', '四', '五', '六'][value]
    }
    if (result.length > 0 && value < 10) {
      value = `0${value}`
    }
    return value || 0
  })
  return time_str
}

