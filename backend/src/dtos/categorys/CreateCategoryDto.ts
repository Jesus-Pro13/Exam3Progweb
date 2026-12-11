export class CreateCategoryDTO{
    private constructor(
        private name: string,
        private description: string, 

    ){}

    public static create(obj: unknown){
        if(!obj){
            throw new Error('data cannot be empty');
        }

        if (typeof obj !=='object') {
            throw new Error('invalid data');
        }

        const {name, description} = obj as Record<string, unknown>;

        if (!name || typeof name !=='string' || !name.trim() || (name.length>=1 && name.length <=255)) {
            throw new Error('name is required');
        }
        if (!description || typeof description !=='string' || !description.trim()) {
            throw new Error('description is required');
        }
        

        return new CreateCategoryDTO(name, description)
    }

    

}
