import * as apiModel from './api/project.api-model';
import * as viewModel from './project.vm';
import { mapProjectFromApiToVm } from './project.mapper';


describe('mapper specs', () => {
    it('Debe devolver un project de tipo viewModel dado un project de tipo apiModel', () => {
        // Arrange

        const employeesummary: apiModel.EmployeeSummary[] = [{
            id: '1',
            isAssigned: true,
            employeeName: 'Raquel González'
        }];

        const employeesummaryResult: apiModel.EmployeeSummary[] = [{
            id: '1',
            isAssigned: true,
            employeeName: 'Raquel González'
        }];

        const project: apiModel.Project = {
            id: '1',
            name: 'Revolut',
            externalId: '1',
            comments: 'None',
            isActive: true,
            employees: employeesummary,
        }

        // Act
        const result = mapProjectFromApiToVm(project);

        // Assert 
        const expectedResult: viewModel.Project = {
            id: '1',
            name: 'Revolut',
            externalId: '1',
            comments: 'None',
            isActive: true,
            employees: employeesummaryResult,
        }

        expect(result).toEqual(expectedResult);

    })

    it.each<{ project: apiModel.Project }>([
        { project: null },
        { project: undefined },
    ])('Debe devolver un project vacío de tipo viewModel dado un project de tipo apiModel $project', ({ project }) => {
        // Act
        const result = mapProjectFromApiToVm(project);

        // Assert
        const expectedResult: viewModel.Project = viewModel.createEmptyProject();

        expect(result).toEqual(expectedResult);
    })

    it.each<{ employeeSummary: apiModel.EmployeeSummary[] }>([
        { employeeSummary: null },
        { employeeSummary: undefined },
        { employeeSummary: [] },
    ])('Debe devolver un project de tipo viewModel con los employees como array vacío en caso de que en el project de tipo apiModel los employees sean $employeeSummary', ({ employeeSummary }) => {
        // Arrange
        const project: apiModel.Project = {
            id: '1',
            name: 'Revolut',
            externalId: '1',
            comments: 'None',
            isActive: true,
            employees: employeeSummary,
        };
        const employeeSummaryResult: apiModel.EmployeeSummary[] = [];

        // Act
        const result = mapProjectFromApiToVm(project);

        // Assert 

        const expectedResult: viewModel.Project = {
            id: '1',
            name: 'Revolut',
            externalId: '1',
            comments: 'None',
            isActive: true,
            employees: employeeSummaryResult,
        }

        expect(result).toEqual(expectedResult);

    })


})  