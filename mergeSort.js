function mergeSort(arr) {
    console.log("this was printined recursively")
    if (arr.length <= 1) {
        return arr;
    }

    let firstHalf = mergeSort(arr.slice(0, Math.floor(arr.length / 2)));
    let secondHalf = mergeSort(arr.slice(Math.floor(arr.length / 2)));

    return merge(firstHalf, secondHalf);
}

function merge(array, array2) {
    let arr1 = array;
    let arr2 = array2;
    let totalLength = arr1.length + arr2.length;

    let result = []
    for (let i = 0; i < totalLength; i++) {
        let leftNum = arr1[0]
        let rightNum = arr2[0];
        if (arr1.length <= 0) {
            arr2.forEach((num) => result.push(num));
            break;
        };
        if (arr2.length <= 0) {
            arr1.forEach((num) => result.push(num));
            break;
        };


        if (leftNum > rightNum) {
            result.push(rightNum);
            arr2.splice(0, 1);
        }else {
            result.push(leftNum);
            arr1.splice(0, 1);
        }
    }
    return result;
}

export {mergeSort}