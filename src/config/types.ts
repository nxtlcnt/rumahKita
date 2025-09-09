export type FilterOperators = '=' | '<' | '>' | '<=' | '>=' | '!=';

export type FilterCriteria = {
    column: string,
    value: string | number,
    operator: FilterOperators,
}
