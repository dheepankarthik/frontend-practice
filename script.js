function myFunction(arr, target) {
    let left = 0
    let right = arr.length - 1

    let result = []

    while (left < right) {
        currSum = arr[left] + arr[right]
        if (currSum == target) {
            result.push([arr[left], arr[right]])
            left += 1
            right -= 1
        } else if (currSum < target) {
            left += 1
        } else {
            right -= 1
        }
    }

    return result

}

let inputArr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

let inputResult = myFunction(inputArr, 11)

console.log(inputResult)