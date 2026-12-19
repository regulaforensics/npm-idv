export class PrepareWorkflowConfig {
    workflowId
    locale

    constructor(params) {
        this.workflowId = params?.workflowId
        this.locale = params?.locale
    }

    static fromJson(jsonObject) {
        if (jsonObject == null) return null
        const result = new PrepareWorkflowConfig()
        result.workflowId = jsonObject["workflowId"]
        result.locale = jsonObject["locale"]
        return result
    }

    toJson() {
        return {
            "workflowId": this.workflowId,
            "locale": this.locale,
        }
    }
}
