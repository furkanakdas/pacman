

export function removeElementFromArray(array:any[],element:any){

    // İlk 3 değerinin indeksini bulma
    const indexToRemove = array.indexOf(element);

    if (indexToRemove !== -1) {
        // 3 değerini diziden çıkarma
        array.splice(indexToRemove, 1);
    }

}


export function filterElementFromArray(array:any[],fon: (rect : any) => boolean){

    const indexToRemove = array.findIndex(fon);

        if (indexToRemove !== -1) {
            array.splice(indexToRemove, 1);
        }

}

//works only for basic data formats
export function arraysEqual(arr1: string[], arr2: string[]): boolean {
    return JSON.stringify(arr1) === JSON.stringify(arr2);
}


// export function getRandomNumber(num: number): number {
//     return Math.floor(Math.random() * num);
//   }

//min and max included
export  function getRandomNumberInRange(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
  